const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Cenario = require('./src/models/cenario');

dotenv.config();

const cenarios = [
  {
    titulo: "Falsa Central de Segurança",
    descricao: "Ligação fingindo ser do banco.",
    dificuldade: "Médio",
    perguntas: [
      {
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
      }
    ]
  },

  {
    titulo: "Golpe do Falso Motoboy",
    descricao: "Golpista solicita entrega do cartão.",
    dificuldade: "Difícil",
    perguntas: [
      {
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
      }
    ]
  },

  {
    titulo: "Empréstimo Não Solicitado",
    descricao: "Ligação informando empréstimo suspeito.",
    dificuldade: "Fácil",
    perguntas: [
      {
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
      }
    ]
  },

  {
    titulo: "Clonagem de WhatsApp",
    descricao: "Solicitação de código de verificação.",
    dificuldade: "Médio",
    perguntas: [
      {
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
      }
    ]
  }
];

const popular = async () => {

  try {

    await mongoose.connect(process.env.MONGO_URI);

    console.log('Banco conectado');

    await Cenario.deleteMany({});

    await Cenario.insertMany(cenarios);

    console.log('Cenários cadastrados com sucesso');

    process.exit();

  } catch (err) {

    console.log(err);

    process.exit(1);

  }

};

popular();