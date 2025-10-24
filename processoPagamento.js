// PROJETO 02 - EXTENSÃO DO SISTEMA DE PROCESSAMENTO DE PAGAMENTO
// Padrão: Chain of Responsibility

//Classe base abstrata
class EtapaProcesso {
  constructor() {
    this.proxima = null;
  }

  setProxima(etapa) {
    this.proxima = etapa;
  }

  processar(pagamento) {
    throw new Error("O método processar() deve ser implementado nas subclasses.");
  }

  executarProximo(pagamento) {
    if (this.proxima) {
      this.proxima.processar(pagamento);
    } else {
      console.log("Processamento finalizado com sucesso!");
    }
  }
}

//Etapa de autenticação
class EtapaAutenticacao extends EtapaProcesso {
  processar(pagamento) {
    if (pagamento.autenticado) {
      console.log("Autenticação bem-sucedida.");
      this.executarProximo(pagamento);
    } else {
      console.log("Falha na autenticação. Pagamento bloqueado.");
    }
  }
}

//Nova etapa de detecção de fraude
class EtapaDeteccaoFraude extends EtapaProcesso {
  processar(pagamento) {
    console.log("Verificando possíveis fraudes...");

    if (pagamento.fraudeDetectada) {
      console.log("Fraude detectada! Transação cancelada.");
    } else {
      console.log("Nenhuma fraude detectada.");
      this.executarProximo(pagamento);
    }
  }
}

//Etapa de confirmação do pagamento
class EtapaConfirmacao extends EtapaProcesso {
  processar(pagamento) {
    console.log("Pagamento confirmado com sucesso!");
    this.executarProximo(pagamento);
  }
}

//Configuração da cadeia de responsabilidade
const etapaAutenticacao = new EtapaAutenticacao();
const etapaFraude = new EtapaDeteccaoFraude();
const etapaConfirmacao = new EtapaConfirmacao();

// Encadeamento: Autenticação - Fraude - Confirmação
etapaAutenticacao.setProxima(etapaFraude);
etapaFraude.setProxima(etapaConfirmacao);

//Testes de simulação
console.log("\n--- TESTE 1: Pagamento legítimo ---");
const pagamento1 = { autenticado: true, fraudeDetectada: false };
etapaAutenticacao.processar(pagamento1);

console.log("\n--- TESTE 2: Pagamento fraudulento ---");
const pagamento2 = { autenticado: true, fraudeDetectada: true };
etapaAutenticacao.processar(pagamento2);

console.log("\n--- TESTE 3: Falha na autenticação ---");
const pagamento3 = { autenticado: false, fraudeDetectada: false };
etapaAutenticacao.processar(pagamento3);
