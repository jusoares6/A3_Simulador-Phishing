const mongoose = require('mongoose');

const CenarioSchema = new mongoose.Schema(
{
    titulo: {
        type: String,
        required: true
    },

    descricao: String,

    categoria: {
        type: String,
        required: true
    },

    dificuldade: String,

    perguntas: [
        {
            texto: String,

            ordem: Number,

            alternativas: [
                {
                    texto: String,
                    correta: Boolean,
                    feedback: String
                }
            ]
        }
    ]
},
{
    timestamps: true
}
);

module.exports = mongoose.model('Cenario', CenarioSchema);