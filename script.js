const produtos = [
  {
    nome: "Segunda-Feira",
    preco: [
      { nome: "Entregar programação e recolher estornos", acao: false },
      { nome: "Liberar planos", acao: true },
      { nome: "Ajustar SAP conforme estornos", acao: false },
      { nome: "Retirar data 03 das ordens estornadas", acao: true },
      { nome: "Justificar ordens não executadas no GPI", acao: true },
      { nome: "Escanear estornos e incluir na pasta", acao: false },
      { nome: "Tratar ordens CONF sem AENT", acao: true },
      { nome: "Monitorar reemissão de PTs", acao: false }
    ]
  },
  {
    nome: "Terça-Feira",
    preco: [
      { nome: "Checar PTs de quarta-feira", acao: false },
      { nome: "Alinhar andamento dos trabalhos", acao: false },
      { nome: "Informar demandas ao planejador", acao: false },
      { nome: "Verificar novas pendências sem AENT", acao: true }
    ]
  },
  {
    nome: "Quarta-Feira",
    preco: [
      { nome: "Ir à área para confirmações pendentes", acao: false },
      { nome: "Imprimir programação", acao: false },
      { nome: "Alinhar execução com encarregados", acao: false },
      { nome: "Checar PTs de quinta-feira", acao: false },
      { nome: "Passar informações ao planejador", acao: false },
      { nome: "Datar ordens com data 03", acao: true },
      { nome: "Identificar tarefas não confirmadas", acao: false },
      { nome: "Verificar preventivas em atraso", acao: true }
    ]
  },
  {
    nome: "Quinta-Feira",
    preco: [
      { nome: "Alinhar PTs de sexta-feira", acao: false },
      { nome: "Confirmar atividades não executadas", acao: false },
      { nome: "Validar alterações no cenário", acao: false },
      { nome: "Verificar tarefas com data 03", acao: true },
      { nome: "Verificar novas pendências sem AENT", acao: true }
    ]
  },
  {
    nome: "Sexta-Feira",
    preco: [
      { nome: "Acompanhar programação", acao: true },
      { nome: "Mapear PTs do fim de semana e segunda-feira", acao: false },
      { nome: "Confirmar ordens pendentes", acao: true },
      { nome: "Imprimir e entregar programação e estornos", acao: false }
    ]
  }
];

const catalogo = document.getElementById("catalogo");

/* ===== CALENDÁRIO ===== */

const BASE_DATE = new Date("2026-06-20T00:00:00");

function getSemanaAtual() {
  const hoje = new Date();
  const dias = Math.floor((hoje - BASE_DATE) / (1000 * 60 * 60 * 24));
  return 26 + Math.floor(dias / 7);
}

function getInicioSemana() {
  const hoje = new Date();
  const dias = Math.floor((hoje - BASE_DATE) / (1000 * 60 * 60 * 24));
  const semanas = Math.floor(dias / 7);

  const inicio = new Date(BASE_DATE);
  inicio.setDate(inicio.getDate() + semanas * 7);

  return inicio;
}

function getFimSemana() {
  const inicio = getInicioSemana();
  const fim = new Date(inicio);
  fim.setDate(fim.getDate() + 6);
  return fim;
}

/* ===== HEADER ===== */

const semanaEl = document.getElementById("semanaAtual");
const periodoEl = document.getElementById("periodoSemana");

if (semanaEl) {
  semanaEl.innerText = "Semana " + getSemanaAtual();
}

if (periodoEl) {
  periodoEl.innerText =
    getInicioSemana().toLocaleDateString() +
    " - " +
    getFimSemana().toLocaleDateString();
}

/* ===== RENDER ===== */

function render() {

  let html = "";

  produtos.forEach((produto, index) => {

    const hoje = new Date().getDay();
    const segundaIndex = 1;

    const isHoje = (index === hoje - segundaIndex);

    html += `
      <div class="produto ${isHoje ? "hoje" : ""}" data-index="${index}">
        <div class="card">
          <div class="texto">
            <h2>${produto.nome}</h2>

            <div class="tarefas">
              ${produto.preco.map(item => {

                const tarefa = typeof item === "string" ? item : item.nome;

                return `<div class="tarefa">• ${tarefa}</div>`;

              }).join("")}
            </div>

          </div>
        </div>
      </div>
    `;
  });

  catalogo.innerHTML = html;

  document.querySelectorAll(".produto").forEach(card => {
    card.addEventListener("click", () => {

      const index = card.dataset.index;

      localStorage.setItem(
        "diaSelecionado",
        JSON.stringify(produtos[index])
      );

      window.location.href = "dia.html";
    });
  });
}

/* init */
render();