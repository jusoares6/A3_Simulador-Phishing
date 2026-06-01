const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Cenario = require('./src/models/cenario');

dotenv.config();

const cenarios = [

  {
    titulo: "Falsa Central de Segurança",
    descricao: "Ligação fingindo ser do banco.",
    categoria: "Banco",
    dificuldade: "Médio",
    perguntas: [{
      texto: "Detectamos um PIX suspeito. Para cancelar, informe sua senha.",
      ordem: 1,
      alternativas: [
        {
          texto: "Informar a senha",
          correta: false,
          feedback: "Nunca informe sua senha bancária por telefone."
        },
        {
          texto: "Desligar e ligar para o banco oficial",
          correta: true,
          feedback: "Correto! Sempre confirme pelos canais oficiais."
        }
      ]
    }]
  },

  {
    titulo: "Golpe do Falso Motoboy",
    descricao: "Golpista solicita entrega do cartão.",
    categoria: "Banco",
    dificuldade: "Difícil",
    perguntas: [{
      texto: "O atendente pede para cortar o cartão e entregar para um motoboy do banco.",
      ordem: 1,
      alternativas: [
        {
          texto: "Entregar o cartão",
          correta: false,
          feedback: "Bancos nunca enviam motoboys para buscar cartões."
        },
        {
          texto: "Recusar e contatar o banco",
          correta: true,
          feedback: "Correto! Isso é um golpe muito comum."
        }
      ]
    }]
  },

  {
    titulo: "Empréstimo Não Solicitado",
    descricao: "Ligação informando empréstimo suspeito.",
    categoria: "Banco",
    dificuldade: "Fácil",
    perguntas: [{
      texto: "O atendente diz que um empréstimo foi feito em seu nome.",
      ordem: 1,
      alternativas: [
        {
          texto: "Passar seus dados para cancelar",
          correta: false,
          feedback: "Golpistas usam isso para roubar dados pessoais."
        },
        {
          texto: "Desligar e verificar no aplicativo oficial",
          correta: true,
          feedback: "Correto! Sempre confirme nos canais oficiais."
        }
      ]
    }]
  },

  {
    titulo: "Clonagem de WhatsApp",
    descricao: "Solicitação de código de verificação.",
    categoria: "WhatsApp",
    dificuldade: "Médio",
    perguntas: [{
      texto: "Você recebe ligação pedindo código enviado por SMS.",
      ordem: 1,
      alternativas: [
        {
          texto: "Informar o código",
          correta: false,
          feedback: "Esse código permite clonar sua conta."
        },
        {
          texto: "Nunca compartilhar códigos",
          correta: true,
          feedback: "Correto! Códigos de verificação são pessoais."
        }
      ]
    }]
  },

  {
    titulo: "Prêmio Inesperado",
    descricao: "Mensagem sobre sorteio.",
    categoria: "SMS",
    dificuldade: "Fácil",
    perguntas: [{
      texto: "Você ganhou um celular e precisa clicar em um link para resgatar.",
      ordem: 1,
      alternativas: [
        {
          texto: "Clicar no link",
          correta: false,
          feedback: "Links desconhecidos podem direcionar para golpes."
        },
        {
          texto: "Verificar a promoção no site oficial",
          correta: true,
          feedback: "Correto! Sempre confirme promoções."
        }
      ]
    }]
  },

  {
    titulo: "Netflix Suspensa",
    descricao: "E-mail de pagamento pendente.",
    categoria: "Email",
    dificuldade: "Fácil",
    perguntas: [{
      texto: "Você recebe e-mail informando falha no pagamento da Netflix.",
      ordem: 1,
      alternativas: [
        {
          texto: "Atualizar pelo link recebido",
          correta: false,
          feedback: "O link pode levar para um site falso."
        },
        {
          texto: "Entrar diretamente no site oficial",
          correta: true,
          feedback: "Correto! Utilize apenas canais oficiais."
        }
      ]
    }]
  },

  {
    titulo: "Entrega Pendente",
    descricao: "SMS sobre encomenda.",
    categoria: "SMS",
    dificuldade: "Médio",
    perguntas: [{
      texto: "Você recebe SMS informando taxa para liberar encomenda.",
      ordem: 1,
      alternativas: [
        {
          texto: "Pagar imediatamente",
          correta: false,
          feedback: "Golpistas exploram compras e entregas."
        },
        {
          texto: "Consultar o rastreamento oficial",
          correta: true,
          feedback: "Correto! Verifique diretamente com a transportadora."
        }
      ]
    }]
  },

  {
    titulo: "Atualização de Senha Corporativa",
    descricao: "E-mail fingindo ser do TI.",
    categoria: "Email",
    dificuldade: "Médio",
    perguntas: [{
      texto: "Você recebe e-mail pedindo redefinição urgente da senha.",
      ordem: 1,
      alternativas: [
        {
          texto: "Clicar no link recebido",
          correta: false,
          feedback: "Pode ser uma página falsa."
        },
        {
          texto: "Validar com a equipe de TI",
          correta: true,
          feedback: "Correto! Confirme a solicitação."
        }
      ]
    }]
  },

  {
    titulo: "QR Code Suspeito",
    descricao: "Pagamento por QR Code.",
    categoria: "PIX",
    dificuldade: "Médio",
    perguntas: [{
      texto: "Um desconhecido envia QR Code para pagamento urgente.",
      ordem: 1,
      alternativas: [
        {
          texto: "Efetuar o pagamento",
          correta: false,
          feedback: "Valide sempre a origem da cobrança."
        },
        {
          texto: "Confirmar a cobrança antes",
          correta: true,
          feedback: "Correto!"
        }
      ]
    }]
  },

  {
    titulo: "Código do Instagram",
    descricao: "Pedido de código de recuperação.",
    categoria: "Redes Sociais",
    dificuldade: "Médio",
    perguntas: [{
      texto: "Um amigo pede o código recebido por SMS.",
      ordem: 1,
      alternativas: [
        {
          texto: "Enviar o código",
          correta: false,
          feedback: "O código pode permitir acesso à sua conta."
        },
        {
          texto: "Não compartilhar códigos",
          correta: true,
          feedback: "Correto!"
        }
      ]
    }]
  },

  {
    titulo: "Pesquisa Premiada",
    descricao: "Formulário suspeito.",
    categoria: "Email",
    dificuldade: "Fácil",
    perguntas: [{
      texto: "Você recebe pesquisa prometendo prêmio em dinheiro.",
      ordem: 1,
      alternativas: [
        {
          texto: "Preencher dados pessoais",
          correta: false,
          feedback: "Seus dados podem ser utilizados em golpes."
        },
        {
          texto: "Pesquisar a empresa antes",
          correta: true,
          feedback: "Correto!"
        }
      ]
    }]
  },

  {
    titulo: "PIX Errado",
    descricao: "Pedido de devolução.",
    categoria: "PIX",
    dificuldade: "Difícil",
    perguntas: [{
      texto: "Alguém diz ter feito PIX errado e pede devolução imediata.",
      ordem: 1,
      alternativas: [
        {
          texto: "Transferir imediatamente",
          correta: false,
          feedback: "Pode fazer parte de um golpe."
        },
        {
          texto: "Confirmar o recebimento antes",
          correta: true,
          feedback: "Correto!"
        }
      ]
    }]
  },

  {
    titulo: "Marketplace Falso",
    descricao: "Compra online suspeita.",
    categoria: "Marketplace",
    dificuldade: "Médio",
    perguntas: [{
      texto: "Produto muito abaixo do preço de mercado.",
      ordem: 1,
      alternativas: [
        {
          texto: "Comprar imediatamente",
          correta: false,
          feedback: "Ofertas muito vantajosas podem ser golpes."
        },
        {
          texto: "Pesquisar reputação do vendedor",
          correta: true,
          feedback: "Correto!"
        }
      ]
    }]
  },

  {
    titulo: "Falso Recrutador",
    descricao: "Oferta de emprego suspeita.",
    categoria: "RH",
    dificuldade: "Médio",
    perguntas: [{
      texto: "Recrutador pede pagamento para participar do processo seletivo.",
      ordem: 1,
      alternativas: [
        {
          texto: "Efetuar o pagamento",
          correta: false,
          feedback: "Empresas legítimas não cobram por processos seletivos."
        },
        {
          texto: "Desconfiar e pesquisar a empresa",
          correta: true,
          feedback: "Correto!"
        }
      ]
    }]
  },

  {
    titulo: "Wi-Fi Gratuito",
    descricao: "Rede pública desconhecida.",
    categoria: "Segurança Digital",
    dificuldade: "Fácil",
    perguntas: [{
      texto: "Você encontra uma rede Wi-Fi gratuita sem identificação.",
      ordem: 1,
      alternativas: [
        {
          texto: "Conectar imediatamente",
          correta: false,
          feedback: "Redes falsas podem capturar informações."
        },
        {
          texto: "Evitar acessar dados sensíveis",
          correta: true,
          feedback: "Correto!"
        }
      ]
    }]
  },

  {
    titulo: "Atualização do Banco",
    descricao: "Aplicativo falso.",
    categoria: "Banco",
    dificuldade: "Difícil",
    perguntas: [{
      texto: "Mensagem pede instalação urgente de aplicativo bancário.",
      ordem: 1,
      alternativas: [
        {
          texto: "Instalar pelo link recebido",
          correta: false,
          feedback: "Pode ser malware."
        },
        {
          texto: "Baixar somente na loja oficial",
          correta: true,
          feedback: "Correto!"
        }
      ]
    }]
  },

  {
    titulo: "Falsa Multa",
    descricao: "Boleto suspeito.",
    categoria: "Email",
    dificuldade: "Médio",
    perguntas: [{
      texto: "Você recebe boleto de multa inesperada por e-mail.",
      ordem: 1,
      alternativas: [
        {
          texto: "Pagar imediatamente",
          correta: false,
          feedback: "Confirme a autenticidade primeiro."
        },
        {
          texto: "Consultar o órgão responsável",
          correta: true,
          feedback: "Correto!"
        }
      ]
    }]
  },

  {
    titulo: "Convite para Reunião",
    descricao: "Link corporativo suspeito.",
    categoria: "Corporativo",
    dificuldade: "Médio",
    perguntas: [{
      texto: "Você recebe convite de reunião de remetente desconhecido.",
      ordem: 1,
      alternativas: [
        {
          texto: "Abrir imediatamente",
          correta: false,
          feedback: "Links desconhecidos podem ser maliciosos."
        },
        {
          texto: "Confirmar com o organizador",
          correta: true,
          feedback: "Correto!"
        }
      ]
    }]
  },

  {
    titulo: "Promoção Relâmpago",
    descricao: "Oferta limitada.",
    categoria: "Compras Online",
    dificuldade: "Fácil",
    perguntas: [{
      texto: "Oferta imperdível exige cadastro imediato.",
      ordem: 1,
      alternativas: [
        {
          texto: "Cadastrar todos os dados",
          correta: false,
          feedback: "Promoções falsas são comuns."
        },
        {
          texto: "Verificar a empresa primeiro",
          correta: true,
          feedback: "Correto!"
        }
      ]
    }]
  },

  {
    titulo: "Suporte Remoto",
    descricao: "Pedido de acesso ao computador.",
    categoria: "Suporte Técnico",
    dificuldade: "Difícil",
    perguntas: [{
      texto: "Suposto técnico pede acesso remoto ao computador.",
      ordem: 1,
      alternativas: [
        {
          texto: "Permitir acesso",
          correta: false,
          feedback: "Isso pode comprometer seu dispositivo."
        },
        {
          texto: "Confirmar com a empresa responsável",
          correta: true,
          feedback: "Correto!"
        }
      ]
    }]
  }

];

const popular = async () => {

  try {

    await mongoose.connect(
        process.env.MONGO_URI,
        {
        dbName: 'simulador'
        }
    );

    await Cenario.deleteMany({});

    await Cenario.insertMany(cenarios);

    console.log(`Cenários cadastrados: ${cenarios.length}`);

    process.exit();

  } catch (err) {

    console.log(err);

    process.exit(1);

  }

};

popular();