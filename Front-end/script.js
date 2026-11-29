/* BANCO DE CURSOS INICIAL */

const cursos = [
  {
    id: 1,
    titulo: "Educação Financeira",
    categoria: "gestao",
    nivel: "Iniciante",
    descricao: "Aprenda os fundamentos para organizar sua vida financeira.",
    imagem: "https://images.unsplash.com/photo-1554224155-26032ffc0d07?w=600",

    modulos: [
      {
        titulo: "Introdução à Educação Financeira",
        aulas: [
          "O que é educação financeira?",
          "A importância do dinheiro",
          "Necessidades e desejos",
          "Exercício de aprendizagem",
        ],
      },
      {
        titulo: "Organização Financeira",
        aulas: [
          "Conhecendo sua situação financeira",
          "Organizando suas receitas",
          "Identificando suas despesas",
          "Atividade prática",
        ],
      },
      {
        titulo: "Planejamento Financeiro",
        aulas: [
          "Como estabelecer objetivos",
          "Criando metas financeiras",
          "Planejamento mensal",
        ],
      },
    ],
  },

  {
    id: 2,
    titulo: "Controle de Gastos",
    categoria: "gestao",
    nivel: "Iniciante",
    descricao: "Aprenda a controlar suas despesas e organizar seu orçamento.",
    imagem:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600",

    modulos: [
      {
        titulo: "Conhecendo seus Gastos",
        aulas: [
          "O que são despesas fixas?",
          "O que são despesas variáveis?",
          "Identificando gastos desnecessários",
        ],
      },
      {
        titulo: "Construindo um Orçamento",
        aulas: [
          "Como montar um orçamento",
          "Distribuição da renda",
          "Exercício de orçamento",
        ],
      },
    ],
  },

  {
    id: 3,
    titulo: "Planejamento Financeiro",
    categoria: "gestao",
    nivel: "Intermediário",
    descricao: "Aprenda a estabelecer metas e planejar seu futuro financeiro.",
    imagem:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600",

    modulos: [
      {
        titulo: "Metas Financeiras",
        aulas: [
          "Definindo objetivos",
          "Metas de curto e longo prazo",
          "Organizando prioridades",
        ],
      },
      {
        titulo: "Reserva Financeira",
        aulas: [
          "O que é reserva de emergência?",
          "Como planejar uma reserva",
          "Atividade prática",
        ],
      },
    ],
  },

  {
    id: 4,
    titulo: "Primeiros Passos nos Investimentos",
    categoria: "investimentos",
    nivel: "Iniciante",
    descricao: "Conheça os conceitos básicos do mundo dos investimentos.",
    imagem:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600",

    modulos: [
      {
        titulo: "Introdução aos Investimentos",
        aulas: [
          "O que são investimentos?",
          "Diferença entre poupar e investir",
          "O que é rentabilidade?",
          "Entendendo os riscos",
        ],
      },
      {
        titulo: "Perfil de Investidor",
        aulas: [
          "O que é perfil de investidor?",
          "Perfil conservador",
          "Perfil moderado",
          "Perfil arrojado",
        ],
      },
    ],
  },

  {
    id: 5,
    titulo: "Introdução à Renda Fixa",
    categoria: "investimentos",
    nivel: "Iniciante",
    descricao: "Conheça CDB, Tesouro Direto e outros títulos de renda fixa.",
    imagem:
      "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=600",

    modulos: [
      {
        titulo: "Fundamentos da Renda Fixa",
        aulas: [
          "O que é renda fixa?",
          "Como funciona a rentabilidade?",
          "Entendendo o CDI e a Selic",
        ],
      },
      {
        titulo: "Principais Investimentos",
        aulas: [
          "Tesouro Direto",
          "Certificado de Depósito Bancário",
          "LCI e LCA",
        ],
      },
    ],
  },

  {
    id: 6,
    titulo: "Introdução à Bolsa de Valores",
    categoria: "investimentos",
    nivel: "Intermediário",
    descricao: "Entenda o funcionamento das ações e do mercado financeiro.",
    imagem:
      "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=600",

    modulos: [
      {
        titulo: "Conhecendo a Bolsa",
        aulas: [
          "O que é a Bolsa de Valores?",
          "O que são ações?",
          "Como funciona o mercado?",
        ],
      },
      {
        titulo: "Fundos de Investimento",
        aulas: [
          "O que são fundos?",
          "Fundos imobiliários",
          "Diversificação de investimentos",
        ],
      },
    ],
  },
];

/* ELEMENTOS DA PÁGINA */

const listaCursos = document.getElementById("lista-cursos");
const areaModulos = document.getElementById("area-modulos");
const pesquisa = document.getElementById("pesquisa");

let categoriaAtual = "todos";
let cursoAtual = null;

/* MOSTRAR CURSOS */

function mostrarCursos(filtro = "todos", busca = "") {
  categoriaAtual = filtro;

  listaCursos.innerHTML = "";

  areaModulos.classList.remove("visivel");
  listaCursos.classList.remove("oculto");

  const cursosFiltrados = cursos.filter((curso) => {
    const correspondeCategoria =
      filtro === "todos" || curso.categoria === filtro;

    const correspondeBusca = curso.titulo
      .toLowerCase()
      .includes(busca.toLowerCase());

    return correspondeCategoria && correspondeBusca;
  });

  if (cursosFiltrados.length === 0) {
    listaCursos.innerHTML = "<p>Nenhum curso encontrado.</p>";
    return;
  }

  cursosFiltrados.forEach((curso) => {
    const totalAulas = curso.modulos.reduce(
      (total, modulo) => total + modulo.aulas.length,
      0,
    );

    const card = document.createElement("div");

    card.className = "card";

    card.innerHTML = `
            <img src="${curso.imagem}" alt="${curso.titulo}">

            <div class="card-conteudo">

                <span class="etiqueta">${curso.nivel}</span>

                <h3>${curso.titulo}</h3>

                <p>${curso.descricao}</p>

                <div class="info-curso">
                    ${curso.modulos.length} módulos |
                    ${totalAulas} aulas
                </div>

                <button>
                    Acessar curso →
                </button>

            </div>
        `;

    card
      .querySelector("button")
      .addEventListener("click", () => abrirCurso(curso.id));

    listaCursos.appendChild(card);
  });
}

/* ABRIR CURSO */

function abrirCurso(id) {
  cursoAtual = cursos.find((curso) => curso.id === id);

  listaCursos.classList.add("oculto");
  areaModulos.classList.add("visivel");

  renderizarModulos();

  window.scrollTo({
    top: document.getElementById("cursos").offsetTop,
    behavior: "smooth",
  });
}

/* RENDERIZAR TELA DO CURSO */

function renderizarModulos() {
  areaModulos.innerHTML = `

        <button class="voltar" onclick="voltarCursos()">
            ← Voltar para os cursos
        </button>

        <div class="cabecalho-curso">

            <span class="destaque">${cursoAtual.nivel}</span>

            <h2>${cursoAtual.titulo}</h2>

            <p>${cursoAtual.descricao}</p>

        </div>

        <div class="conteudo-curso">

            <!-- MENU LATERAL DOS MÓDULOS -->

            <aside class="menu-modulos">

                <h3>Módulos do curso</h3>

                <div class="lista-modulos">

                    ${cursoAtual.modulos
                      .map(
                        (modulo, indice) => `

                        <button
                            class="modulo-item"
                            onclick="selecionarModulo(${indice})"
                        >
                            Módulo ${indice + 1}
                            <br>
                            ${modulo.titulo}
                        </button>

                    `,
                      )
                      .join("")}

                </div>

            </aside>


            <!-- PAINEL DOS CONTEÚDOS -->

            <section class="painel-conteudo" id="painel-conteudo">

                <h3>Conteúdo do módulo</h3>

                <div class="espaco-aula"></div>

            </section>

        </div>

    `;
}

/* SELECIONAR MÓDULO */

function selecionarModulo(indice) {
  const botoes = document.querySelectorAll(".modulo-item");

  botoes.forEach((botao) => {
    botao.classList.remove("ativo");
  });

  botoes[indice].classList.add("ativo");

  const painel = document.getElementById("painel-conteudo");

  painel.innerHTML = `

        <h3>${cursoAtual.modulos[indice].titulo}</h3>

        <div class="espaco-aula"></div>

    `;
}

/* CONTROLE DE CONCLUSÃO DAS AULAS */

function chaveAula(cursoId, modulo, aula) {
  return `aprende-curso-${cursoId}-modulo-${modulo}-aula-${aula}`;
}

function aulaEstaConcluida(cursoId, modulo, aula) {
  return localStorage.getItem(chaveAula(cursoId, modulo, aula)) === "true";
}

function marcarAula(modulo, aula) {
  const chave = chaveAula(cursoAtual.id, modulo, aula);

  const concluida = aulaEstaConcluida(cursoAtual.id, modulo, aula);

  localStorage.setItem(chave, !concluida);

  renderizarModulos();

  document.querySelectorAll(".modulo")[modulo].classList.add("aberto");
}

/* CALCULAR PROGRESSO */

function contarAulasConcluidas() {
  let total = 0;

  cursoAtual.modulos.forEach((modulo, indice) => {
    modulo.aulas.forEach((aula, aulaIndice) => {
      if (aulaEstaConcluida(cursoAtual.id, indice, aulaIndice)) {
        total++;
      }
    });
  });

  return total;
}

/* VOLTAR PARA OS CURSOS */

function voltarCursos() {
  cursoAtual = null;

  areaModulos.classList.remove("visivel");
  listaCursos.classList.remove("oculto");

  window.scrollTo({
    top: document.getElementById("cursos").offsetTop,
    behavior: "smooth",
  });
}

/* FILTROS DE CATEGORIA */

document.querySelectorAll(".filtro").forEach((botao) => {
  botao.addEventListener("click", () => {
    document.querySelectorAll(".filtro").forEach((item) => {
      item.classList.remove("ativo");
    });

    botao.classList.add("ativo");

    mostrarCursos(botao.dataset.categoria, pesquisa.value);
  });
});

/* PESQUISA DE CURSOS */

pesquisa.addEventListener("input", () => {
  mostrarCursos(categoriaAtual, pesquisa.value);
});

/* INICIALIZAÇÃO */

mostrarCursos();
