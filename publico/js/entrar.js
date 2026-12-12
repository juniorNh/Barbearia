'use strict';

(async () => {

  const sessao = await Api.sessao();

  Interface.menu(sessao);
  Interface.mostrarAvisoGuardado();

  const form = document.getElementById('form-entrar');
  const area = form.dataset.area;

  // Verificar se já existe uma sessão nesta área.
  const u = sessao.utilizador;

  if (u && (area === 'admin') === (u.perfil !== 'cliente')) {
    location.href = RAIZ + (
      area === 'admin'
        ? 'admin/painel.html'
        : 'conta/inicio.html'
    );

    return;
  }

  // Login normal.
  form.addEventListener('submit', async (ev) => {

    ev.preventDefault();

    const botao = form.querySelector('button[type=submit]');
    botao.disabled = true;

    try {

      const dados = await Api.pedir('entrar', 'POST', {
        area,
        email: form.elements.email.value,
        senha: form.elements.senha.value
      });

      Api.csrf = dados.csrf;

      location.href = RAIZ + (
        area === 'admin'
          ? 'admin/painel.html'
          : 'conta/inicio.html'
      );

    } catch (erro) {

      Interface.aviso(erro.message);
      botao.disabled = false;

    }

  });

  // Mostrar a criação inicial apenas quando estiver disponível.
  if (area === 'admin') {

    const secao = document.getElementById('criar-admin');

    try {

      const estado = await Api.pedir('admin_setup_estado');

      secao.hidden = !estado.disponivel;

    } catch (erro) {

      console.error('Erro ao verificar configuração inicial:', erro);

    }

    // Criar a primeira conta administrativa.
    const formAdmin = document.getElementById('form-criar-admin');

    formAdmin.addEventListener('submit', async (ev) => {

      ev.preventDefault();

      const botao = formAdmin.querySelector('button[type=submit]');
      botao.disabled = true;

      try {

        await Api.pedir('admin_setup', 'POST', {
          nome: formAdmin.elements.nome.value,
          email: formAdmin.elements.email.value,
          senha: formAdmin.elements.senha.value,
          senha2: formAdmin.elements.senha2.value,
          chave: formAdmin.elements.chave.value
        });

        formAdmin.reset();
        secao.hidden = true;

        Interface.aviso(
          'Administrador criado com sucesso! Agora podes entrar com o teu email e senha.',
          'sucesso'
        );

      } catch (erro) {

        Interface.aviso(erro.message);
        botao.disabled = false;

      }

    });

  }

})();
