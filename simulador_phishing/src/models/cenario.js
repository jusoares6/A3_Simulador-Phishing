const mongoose = require('mongoose');

const CenarioSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  descricao: { type: String },
  dificuldade: { type: String },
  perguntas: [{
    texto: String,
    ordem: Number,
    alternativas: [{
      texto: String,
      correta: Boolean,
      feedback: String
    }]
  }]
});

module.exports = mongoose.model('Cenario', CenarioSchema);