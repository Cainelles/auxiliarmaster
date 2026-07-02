console.log("🔥 automacao.js carregado");

/* =========================================================
   🔥 FUNÇÃO CENTRAL DE EXECUÇÃO
   ========================================================= */

function executarArquivo(nomeArquivo) {
  console.log("🚀 Executando:", nomeArquivo);

  // abre o .bat (que chama o VBS por trás)
  window.location.href = `/automacoes/${nomeArquivo}`;
}

/* =========================================================
   🔥 MAPA DE AUTOMAÇÕES
   ========================================================= */

window.automacoes = {

  "Liberar planos": {
    run: () => {
      console.log("📌 SAP: liberar planos");
      executarArquivo("planos.bat");
    }
  },

  "Retirar data 03 das ordens estornadas": {
    run: () => {
      console.log("📌 SAP: retirar data 03");
      executarArquivo("data03.bat");
    }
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
      console.log("📌 SAP: tratar CONF sem AENT");
      executarArquivo("aent.bat");
    }
  },

  "Verificar novas pendências sem AENT": {
    run: () => {
      console.log("📌 SAP: verificar pendências");
      executarArquivo("aent.bat");
    }
  },

  "Datar ordens com data 03": {
    run: () => {
      console.log("📌 SAP: datar ordens");
      executarArquivo("datar.bat");
    }
  },

  "Verificar tarefas com data 03": {
    run: () => {
      console.log("📌 SAP: tarefas data 03");
      executarArquivo("tarefas.bat");
    }
  },

  "Confirmar ordens pendentes": {
    run: () => {
      console.log("📌 SAP: confirmar ordens");
      executarArquivo("confirmar.bat");
    }
  },

  "Acompanhar programação": {
    run: () => {
      console.log("📌 SAP: programação");
      executarArquivo("nivelamento.bat");
    }
  },

  "Verificar preventivas em atraso": {
    run: () => {
      console.log("📌 SAP: preventivas");
      executarArquivo("prev.bat");
    }
  }

};

/* =========================================================
   🚀 MOTOR DE EXECUÇÃO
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

  try {
    acao.run();
  } catch (err) {
    console.error("❌ erro ao executar automação:", err);
  }
};