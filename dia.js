document.addEventListener("DOMContentLoaded", () => {

    console.log("🔥 dia.js carregou");

    const dia = JSON.parse(localStorage.getItem("diaSelecionado"));

    if (!dia) {
        document.body.innerHTML = "<h2>Erro: nenhum dia selecionado</h2>";
        return;
    }

    window._diaAtual = dia;

    const chaveEstado = "estadoDia-" + dia.nome;

    const lista = document.getElementById("listaTarefas");
    const progresso = document.getElementById("progresso");
    const barra = document.getElementById("barraProgresso");

    document.getElementById("tituloDia").innerText = dia.nome;

    function getEstado() {
        return JSON.parse(localStorage.getItem(chaveEstado)) || {};
    }

    function salvarEstado(estado) {
        localStorage.setItem(chaveEstado, JSON.stringify(estado));
    }

    function render() {

        const estado = getEstado();

        let total = dia.preco.length;
        let feitos = 0;

        let html = "";

        dia.preco.forEach((item, index) => {

            const tarefa = typeof item === "string" ? item : item.nome;

            // 🔥 REGRA CORRETA DEFINITIVA
            const temBotao = typeof item === "object" && item.acao === true;

            if (estado[index]) feitos++;

            html += `
                <div class="item">

                    <input type="checkbox" data-index="${index}" ${estado[index] ? "checked" : ""}>

                    <span>${tarefa}</span>

                    ${temBotao ? `
                        <button class="btn-iniciar" data-index="${index}">
                            Iniciar
                        </button>
                    ` : ""}

                </div>
            `;
        });

        lista.innerHTML = html;

        const percent = total ? Math.round((feitos / total) * 100) : 0;

        progresso.innerText = percent + "%";

        barra.innerHTML = `
            <div style="
                width:${percent}%;
                height:100%;
                background:#2d6fbb;
                transition:.3s;
                border-radius:10px;
            "></div>
        `;
    }

    document.addEventListener("change", (e) => {

        if (e.target.type !== "checkbox") return;

        const estado = getEstado();
        estado[e.target.dataset.index] = e.target.checked;

        salvarEstado(estado);
        render();
    });

    document.addEventListener("click", (e) => {

        const btn = e.target.closest(".btn-iniciar");
        if (!btn) return;

        const index = Number(btn.dataset.index);
        const item = window._diaAtual?.preco?.[index];

        const tarefa = typeof item === "string" ? item : item.nome;

        const temBotao = typeof item === "object" && item.acao === true;

        if (!temBotao) {
            console.log("❌ tarefa bloqueada");
            return;
        }

        console.log("🚀 iniciando:", tarefa);

        window.executarAutomacao?.(tarefa);

        btn.innerText = "Executando...";
        btn.classList.add("rainbow");
        btn.disabled = true;
    });

    render();

});