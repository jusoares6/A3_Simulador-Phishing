const mongoose = require('mongoose');

const UsuarioSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  scoreTotal: { type: Number, default: 0 },
  dataCriacao: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Usuario', UsuarioSchema);