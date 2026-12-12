<?php
declare(strict_types=1);

final class ControladorSetupAdmin
{
    private const BLOQUEIO = 'djuzzy_barber_primeiro_admin';

    public static function estado(): never
    {
        if (!Pedido::ehLeitura()) {
            Resposta::erro('Método não permitido.', 405);
        }

        $chave = trim((string)getenv('DJUZZY_ADMIN_SETUP_KEY'));

        Resposta::json([
            'disponivel' => $chave !== ''
                && !Utilizador::existeAdministrador()
        ]);
    }

    public static function criar(): never
    {
        $c = Pedido::exigirEscrita();

        $chaveConfigurada = trim(
            (string)getenv('DJUZZY_ADMIN_SETUP_KEY')
        );

        $chaveRecebida = Pedido::texto($c, 'chave');

        if (
            $chaveConfigurada === ''
            || !hash_equals($chaveConfigurada, $chaveRecebida)
        ) {
            Resposta::erro('Chave de configuração inválida.', 403);
        }

        $nome = Pedido::texto($c, 'nome');
        $email = mb_strtolower(Pedido::texto($c, 'email'));
        $senha = (string)($c['senha'] ?? '');
        $senha2 = (string)($c['senha2'] ?? '');

        $erro = Validacao::primeiroErro(
            Validacao::nome($nome),
            Validacao::email($email),
            Validacao::senha($senha, $senha2)
        );

        if ($erro !== null) {
            Resposta::erro($erro);
        }

        $bd = BaseDados::ligar();

        $lock = $bd->query(
            "SELECT GET_LOCK('" . self::BLOQUEIO . "', 10)"
        )->fetchColumn();

        if ((int)$lock !== 1) {
            Resposta::erro(
                'Não foi possível iniciar a criação. Tente novamente.',
                503
            );
        }

        $id = null;
        $erroFinal = null;

        try {

            $bd->beginTransaction();

            if (Utilizador::existeAdministrador()) {

                $erroFinal = 'Já existe um administrador. A criação inicial está bloqueada.';

            } elseif (Utilizador::porEmail($email)) {

                $erroFinal = 'Este email já está registado.';

            } else {

                $id = Utilizador::criar(
                    $nome,
                    $email,
                    $senha,
                    'administrador'
                );

            }

            if ($erroFinal !== null) {
                $bd->rollBack();
            } else {
                $bd->commit();
            }

        } catch (Throwable $e) {

            if ($bd->inTransaction()) {
                $bd->rollBack();
            }

            throw $e;

        } finally {

            $bd->query(
                "SELECT RELEASE_LOCK('" . self::BLOQUEIO . "')"
            );

        }

        if ($erroFinal !== null) {
            Resposta::erro($erroFinal, 409);
        }

        Resposta::json([
            'ok' => true,
            'id' => $id
        ], 201);
    }
}
