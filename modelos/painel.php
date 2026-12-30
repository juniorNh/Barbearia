<?php
declare(strict_types=1);

// Consultas e indicadores do painel administrativo.
final class Painel
{
    public static function dados(?int $funcionarioId, bool $administrador): array
    {
        $bd = BaseDados::ligar();

        // 1. Total de clientes registados.
        $totalClientes = (int)$bd->query(
            'SELECT COUNT(*) FROM clientes'
        )->fetchColumn();

        // 2. Marcações de hoje.
        $s = $bd->query(
            "SELECT
                COUNT(*) AS total,
                SUM(estado = 'pendente') AS pendentes,
                SUM(estado = 'confirmado') AS confirmadas,
                SUM(estado = 'concluido') AS concluidas,
                SUM(estado = 'cancelado') AS canceladas
             FROM agendamentos
             WHERE data_hora >= CURDATE()
             AND data_hora < DATE_ADD(CURDATE(), INTERVAL 1 DAY)"
        );

        $marcacoes = $s->fetch() ?: [];

        // 3. Atendimentos de hoje.
        $sql = "
            SELECT
                COUNT(*) AS total,
                SUM(estado = 'concluido') AS concluidos
            FROM atendimentos
            WHERE data_hora >= CURDATE()
            AND data_hora < DATE_ADD(CURDATE(), INTERVAL 1 DAY)
        ";

        $parametros = [];

        if ($funcionarioId !== null) {
            $sql .= ' AND funcionario_id = ?';
            $parametros[] = $funcionarioId;
        }

        $s = $bd->prepare($sql);
        $s->execute($parametros);

        $atendimentos = $s->fetch() ?: [];

        // 4. Pessoas na fila.
        $fila = Atendimento::fila($funcionarioId);

        // 5. Marcações recentes.
        $s = $bd->query(
            "SELECT
                a.id,
                a.data_hora,
                a.estado,
                c.nome_completo AS cliente,
                s.nome AS servico
             FROM agendamentos a
             JOIN clientes c ON c.id = a.cliente_id
             JOIN servicos s ON s.id = a.servico_id
             ORDER BY a.data_hora DESC
             LIMIT 5"
        );

        $recentes = $s->fetchAll();

        // 6. Movimento dos últimos sete dias.
        $sql = "
            SELECT
                DATE(data_hora) AS dia,
                COUNT(*) AS total
            FROM atendimentos
            WHERE estado = 'concluido'
            AND data_hora >= DATE_SUB(CURDATE(), INTERVAL 6 DAY)
            AND data_hora < DATE_ADD(CURDATE(), INTERVAL 1 DAY)
        ";

        $parametros = [];

        if ($funcionarioId !== null) {
            $sql .= ' AND funcionario_id = ?';
            $parametros[] = $funcionarioId;
        }

        $sql .= ' GROUP BY DATE(data_hora) ORDER BY dia';

        $s = $bd->prepare($sql);
        $s->execute($parametros);

        $resultados = $s->fetchAll();

        // Preparar os sete dias, incluindo os dias sem atendimentos.
        $grafico = [];
        $contagens = [];

        foreach ($resultados as $linha) {
            $contagens[$linha['dia']] = (int)$linha['total'];
        }

        for ($i = 6; $i >= 0; $i--) {
            $dia = date('Y-m-d', strtotime("-{$i} days"));

            $grafico[] = [
                'dia' => $dia,
                'total' => $contagens[$dia] ?? 0
            ];
        }

        // 7. Resposta principal.
        $dados = [
            'total_clientes' => $totalClientes,

            'marcacoes_hoje' => [
                'total' => (int)($marcacoes['total'] ?? 0),
                'pendentes' => (int)($marcacoes['pendentes'] ?? 0),
                'confirmadas' => (int)($marcacoes['confirmadas'] ?? 0),
                'concluidas' => (int)($marcacoes['concluidas'] ?? 0),
                'canceladas' => (int)($marcacoes['canceladas'] ?? 0),
            ],

            'atendimentos_hoje' => (int)($atendimentos['concluidos'] ?? 0),

            'fila_atual' => count($fila),

            'marcacoes_recentes' => $recentes,

            'grafico_atendimentos' => $grafico,
        ];

        // 8. Dados financeiros apenas para administradores.
        if ($administrador) {
            $dados['financas'] = Financas::resumo();
        }

        return $dados;
    }
}
