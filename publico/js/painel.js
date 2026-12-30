'use strict';

(async () => {

  // Verificar acesso ao painel.
  let utilizador;

  try {
    utilizador = await Interface.exigir(
      ['administrador', 'funcionario'],
      'admin/entrar.html'
    );
  } catch (erro) {
    Interface.aviso(erro.message);
    return;
  }

  if (!utilizador) return;

  // Elementos da página.
  const el = id => document.getElementById(id);

  // Formatar números.
  const numero = valor =>
    new Intl.NumberFormat('pt-PT').format(Number(valor || 0));

  // Formatar dinheiro.
  const dinheiro = valor => Interface.formatarPreco(valor || 0);

  // Atualizar data e hora.
  function atualizarRelogio() {

    const agora = new Date();

    el('data-atual').textContent =
      agora.toLocaleDateString('pt-PT', {
        weekday: 'long',
        day: '2-digit',
        month: 'long',
        year: 'numeric'
      });

    el('hora-atual').textContent =
      agora.toLocaleTimeString('pt-PT', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
  }

  // Saudação.
  el('saudacao').textContent =
    `Bem-vindo(a), ${utilizador.nome}!`;

  atualizarRelogio();

  setInterval(atualizarRelogio, 1000);

  // Mostrar estados das marcações.
  function atualizarEstados(marcacoes) {

    el('marcacoes-pendentes').textContent =
      numero(marcacoes.pendentes);

    el('marcacoes-confirmadas').textContent =
      numero(marcacoes.confirmadas);

    el('marcacoes-concluidas').textContent =
      numero(marcacoes.concluidas);

    el('marcacoes-canceladas').textContent =
      numero(marcacoes.canceladas);
  }

  // Construir gráfico dos últimos sete dias.
  function construirGrafico(dados) {

    const grafico = el('grafico-atendimentos');

    grafico.replaceChildren();

    if (!dados || dados.length === 0) {
      grafico.textContent = 'Ainda não existem dados para apresentar.';
      return;
    }

    const barras = Interface.el('div', {
      class: 'grafico-barras'
    });

    const maior = Math.max(
      1,
      ...dados.map(item => Number(item.total))
    );

    dados.forEach(item => {

      const coluna = Interface.el('div', {
        class: 'grafico-coluna'
      });

      const valor = Interface.el('span', {
        class: 'grafico-valor',
        texto: numero(item.total)
      });

      const barra = Interface.el('div', {
        class: 'grafico-barra',
        title: `${numero(item.total)} atendimentos`
      });

      const altura = Number(item.total) > 0
        ? Math.max(4, (Number(item.total) / maior) * 145)
        : 4;

      barra.style.height = `${altura}px`;

      const data = new Date(`${item.dia}T12:00:00`);

      const dia = Interface.el('span', {
        class: 'grafico-dia',
        texto: data.toLocaleDateString('pt-PT', {
          weekday: 'short'
        })
      });

      coluna.append(valor, barra, dia);

      barras.append(coluna);

    });

    grafico.append(barras);
  }

  // Mostrar marcações recentes.
  function mostrarMarcacoes(marcacoes) {

    const tabela = el('tabela-marcacoes');

    tabela.replaceChildren();

    if (!marcacoes || marcacoes.length === 0) {

      const linha = Interface.el('tr');

      const celula = Interface.el('td', {
        colspan: '4',
        texto: 'Ainda não existem marcações.'
      });

      linha.append(celula);
      tabela.append(linha);

      return;
    }

    marcacoes.forEach(marcacao => {

      const linha = Interface.el('tr');

      const data = Interface.el('td', {
        texto: Interface.formatarDataHora(
          marcacao.data_hora
        )
      });

      const cliente = Interface.el('td', {
        texto: marcacao.cliente
      });

      const servico = Interface.el('td', {
        texto: marcacao.servico
      });

      const estado = Interface.el('td');

      estado.append(
        Interface.el('span', {
          class: 'estado-etiqueta',
          texto: Interface.rotuloEstado(marcacao.estado)
        })
      );

      linha.append(data, cliente, servico, estado);

      tabela.append(linha);

    });
  }

  // Construir alertas.
  function mostrarAlertas(dados) {

    const caixa = el('painel-alertas');

    caixa.replaceChildren();

    const pendentes = Number(
      dados.marcacoes_hoje.pendentes || 0
    );

    const fila = Number(dados.fila_atual || 0);

    if (pendentes > 0) {

      caixa.append(
        Interface.el('div', {
          class: 'alerta-item',
          texto: `Existem ${numero(pendentes)} marcação(ões) pendente(s) hoje.`
        })
      );

    }

    if (fila > 0) {

      caixa.append(
        Interface.el('div', {
          class: 'alerta-item',
          texto: `Existem ${numero(fila)} cliente(s) na fila de atendimento.`
        })
      );

    }

    if (pendentes === 0 && fila === 0) {

      caixa.append(
        Interface.el('div', {
          class: 'alerta-item',
          texto: 'Tudo tranquilo! Não existem alertas neste momento.'
        })
      );

    }
  }

  // Mostrar indicadores financeiros.
  function mostrarFinancas(financas) {

    const area = el('area-financeira');

    if (!financas) {
      area.hidden = true;
      return;
    }

    area.hidden = false;

    el('receitas-hoje').textContent =
      dinheiro(financas.receitas_hoje);

    el('receitas-mes').textContent =
      dinheiro(financas.receitas_mes);

    el('despesas-mes').textContent =
      dinheiro(financas.despesas_mes);

    el('lucro-mes').textContent =
      dinheiro(financas.lucro_mes);

    el('por-receber').textContent =
      dinheiro(financas.por_receber);
  }

  // Carregar os dados do painel.
  async function carregarPainel() {

    const botao = el('btn-atualizar');

    botao.disabled = true;
    botao.textContent = 'A atualizar...';

    try {

      const dados = await Api.pedir('painel_dados');

      // Indicadores principais.
      el('total-clientes').textContent =
        numero(dados.total_clientes);

      el('marcacoes-hoje').textContent =
        numero(dados.marcacoes_hoje.total);

      el('atendimentos-hoje').textContent =
        numero(dados.atendimentos_hoje);

      el('fila-atual').textContent =
        numero(dados.fila_atual);

      // Restantes informações.
      atualizarEstados(dados.marcacoes_hoje);

      construirGrafico(dados.grafico_atendimentos);

      mostrarMarcacoes(dados.marcacoes_recentes);

      mostrarAlertas(dados);

      mostrarFinancas(dados.financas);

      // Registar hora da última atualização.
      el('ultima-atualizacao').textContent =
        new Date().toLocaleTimeString('pt-PT', {
          hour: '2-digit',
          minute: '2-digit'
        });

      el('aviso').replaceChildren();

    } catch (erro) {

      Interface.aviso(
        `Não foi possível carregar o painel: ${erro.message}`
      );

    } finally {

      botao.disabled = false;
      botao.textContent = 'Atualizar dados';

    }
  }

  // Botão de atualização.
  el('btn-atualizar').addEventListener(
    'click',
    carregarPainel
  );

  // Primeira atualização.
  await carregarPainel();

})();