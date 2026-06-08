const mongoose = require('mongoose');

const UsuarioSchema = new mongoose.Schema(
{
    nome: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    score: {
        type: Number,
        default: 0
    },

    dificuldadeScore: {
        type: Number,
        default: 0
    }   
},
{
    timestamps: true
}
);

module.exports = mongoose.model('Usuario', UsuarioSchema);