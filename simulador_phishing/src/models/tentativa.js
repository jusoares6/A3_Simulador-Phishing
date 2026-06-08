const mongoose = require('mongoose');

const TentativaSchema = new mongoose.Schema(
{
    usuarioId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Usuario'
    },

    nome: String,

    email: String,

    pontuacao: Number,

    dificuldadeScore: Number,

    totalPerguntas: Number,

    percentual: Number,

    nivel: String
},
{
    timestamps: true
}
);

module.exports =
    mongoose.model('Tentativa', TentativaSchema);