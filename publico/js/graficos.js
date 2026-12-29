'use strict';

const Graficos = {
  NS: 'http://www.w3.org/2000/svg',

  no(nome, atributos = {}, texto = null) {
    const e = document.createElementNS(this.NS, nome);

    for (const [k, v] of Object.entries(atributos)) {
      e.setAttribute(k, String(v));
    }

    if (texto !== null) e.textContent = texto;

    return e;
  },

  compacto(valor) {
    return new Intl.NumberFormat('pt-PT', {
      notation: 'compact',
      maximumFractionDigits: 1
    }).format(valor);
  },

  barras(contentor, categorias, series, linha = null, descricao = '') {
    const L = 760;
    const A = 310;

    const m = {
      e: 65,
      d: 15,
      t: 20,
      b: 45
    };

    const valores = [
      ...series.flatMap(s => s.valores),
      ...(linha ? linha.valores : [])
    ];

    let max = Math.max(0, ...valores);
    let min = Math.min(0, ...valores);

    if (max === min) max = min + 1;

    const margem = (max - min) * 0.12;

    max += margem;
    min -= margem;

    const y = v =>
      m.t + (A - m.t - m.b) *
      (1 - (v - min) / (max - min));

    const n = categorias.length;

    const largura =
      (L - m.e - m.d) / Math.max(n, 1);

    const barra =
      Math.min(24, Math.max(5, (largura * 0.65) / series.length));

    const svg = this.no('svg', {
      viewBox: `0 0 ${L} ${A}`,
      role: 'img',
      'aria-label': descricao || 'Gráfico financeiro',
      preserveAspectRatio: 'xMidYMid meet'
    });

    svg.append(
      this.no('title', {}, descricao || 'Gráfico financeiro')
    );

    // Linhas horizontais e valores
    for (let i = 0; i <= 4; i++) {
      const v = min + ((max - min) * i) / 4;

      svg.append(
        this.no('line', {
          x1: m.e,
          x2: L - m.d,
          y1: y(v),
          y2: y(v),
          class: 'g-eixo'
        })
      );

      svg.append(
        this.no('text', {
          x: m.e - 9,
          y: y(v) + 4,
          'text-anchor': 'end',
          class: 'g-texto'
        }, this.compacto(v))
      );
    }

    // Linha do zero
    if (min < 0) {
      svg.append(
        this.no('line', {
          x1: m.e,
          x2: L - m.d,
          y1: y(0),
          y2: y(0),
          class: 'g-zero'
        })
      );
    }

    const passo = Math.ceil(n / 10);

    // Barras
    categorias.forEach((nome, i) => {
      const x0 =
        m.e + i * largura +
        (largura - barra * series.length) / 2;

      series.forEach((s, j) => {
        const v = s.valores[i] ?? 0;

        const topo = y(Math.max(v, 0));
        const base = y(Math.min(v, 0));

        const rect = this.no('rect', {
          x: x0 + j * barra,
          y: topo,
          width: Math.max(1, barra - 3),
          height: Math.max(1, base - topo),
          rx: 4,
          class: s.classe
        });

        rect.append(
          this.no('title', {},
            `${s.nome}: ${new Intl.NumberFormat('pt-PT').format(v)}`
          )
        );

        svg.append(rect);
      });

      if (i % passo === 0) {
        svg.append(
          this.no('text', {
            x: m.e + i * largura + largura / 2,
            y: A - 15,
            'text-anchor': 'middle',
            class: 'g-texto'
          }, nome)
        );
      }
    });

    // Linha do lucro
    if (linha && n > 0) {
      const ponto = (v, i) =>
        `${m.e + i * largura + largura / 2},${y(v)}`;

      svg.append(
        this.no('polyline', {
          points: linha.valores.map(ponto).join(' '),
          class: linha.classe,
          fill: 'none'
        })
      );

      linha.valores.forEach((v, i) => {
        const circle = this.no('circle', {
          cx: m.e + i * largura + largura / 2,
          cy: y(v),
          r: 4,
          class: 'g-ponto'
        });

        circle.append(
          this.no('title', {},
            `Lucro: ${new Intl.NumberFormat('pt-PT').format(v)}`
          )
        );

        svg.append(circle);
      });
    }

    // Legenda
    const legenda = document.createElement('div');
    legenda.className = 'legenda';

    for (const s of [...series, ...(linha ? [linha] : [])]) {
      const marca = document.createElement('i');
      marca.className = s.legenda;

      const item = document.createElement('span');

      item.append(marca, document.createTextNode(s.nome));

      legenda.append(item);
    }

    contentor.replaceChildren(svg, legenda);
  }
};