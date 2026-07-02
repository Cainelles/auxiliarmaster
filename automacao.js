console.log("🔥 automacao.js carregado");

/* =========================================================
   🔥 MAPA DE AUTOMAÇÕES
   ========================================================= */

window.automacoes = {

  "Liberar planos": {
  run: () => {
    console.log("📌 Executando VBS para SAP...");
    window.open("/planos.vbs");
  }
},

  "Retirar data 03 das ordens estornadas": {
    run: () => console.log("📌 SAP: remover data 03")
  },

  "Justificar ordens não executadas no GPI": {
    run: () => {
      window.open(
        "http://10.150.15.18/mi/gpi/app/justificativaNaoCumprimento.aspx",
        "_blank"
      );
    }
  },

  "Tratar ordens CONF sem AENT": {
  run: () => {
    console.log("📌 Executando VBS para SAP...");
    window.open("/aent.vbs");
  }
},

  "Verificar novas pendências sem AENT": {
  run: () => {
    console.log("📌 Executando VBS para SAP...");
    window.open("/aent.vbs");
  }
},

  "Datar ordens com data 03": {
     run: () => {
    console.log("📌 Executando VBS para SAP...");
    window.open("/datar.vbs");
  }
  },

  "Verificar tarefas com data 03": {
     run: () => {
    console.log("📌 Executando VBS para SAP...");
    window.open("/data.vbs");
  }
  },

  "Retirar data 03 das ordens estornadas": {
     run: () => {
    console.log("📌 Executando VBS para SAP...");
    window.open("/data.vbs");
  }
  },

  "Confirmar ordens pendentes": {
     run: () => {
    console.log("📌 Executando VBS para SAP...");
    window.open("/data.vbs");
  }
  },

  "Acompanhar programação": {
     run: () => {
    console.log("📌 Executando VBS para SAP...");
    window.open("/nivelamento.vbs");
  }
  },

  "Verificar preventivas em atraso": {
     run: () => {
    console.log("📌 Executando VBS para SAP...");
    window.open("/prev.vbs");
  }
  }
};


/* =========================================================
   🚀 MOTOR DE EXECUÇÃO (ROBUSTO)
   ========================================================= */

window.executarAutomacao = function (tarefa) {

  console.log("🚀 executando tarefa:", tarefa);

  if (!tarefa) {
    console.log("❌ tarefa vazia");
    return;
  }

  const acao = window.automacoes[tarefa];

  if (!acao) {
    console.log("⚠️ NÃO ENCONTRADO:", tarefa);
    console.log("📦 disponíveis:", Object.keys(window.automacoes));
    return;
  }

  if (typeof acao.run !== "function") {
    console.log("❌ run inválido:", tarefa);
    return;
  }

  try {
    acao.run();
  } catch (err) {
    console.error("❌ erro ao executar automação:", err);
  }
};