<?php
declare(strict_types=1);

// Controlador responsável pelos dados do painel.
final class ControladorPainel
{
    public static function dados(): never
    {
        // Apenas administrador e funcionário podem aceder.
        $u = Autenticacao::exigir(Autenticacao::PESSOAL);

        // O funcionário consulta os seus próprios atendimentos.
        $funcionarioId = $u['perfil'] === 'funcionario'
            ? (int)$u['id']
            : null;

        // Os dados financeiros são exclusivos do administrador.
        $administrador = $u['perfil'] === 'administrador';

        Resposta::json(
            Painel::dados($funcionarioId, $administrador)
        );
    }
}
