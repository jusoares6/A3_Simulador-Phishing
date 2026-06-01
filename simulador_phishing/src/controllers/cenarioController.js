const Cenario = require('../models/cenario');

async function buscarQuizAleatorio(req, res) {

    try {

        const cenarios = await Cenario.aggregate([
            { $sample: { size: 10 } }
        ]);

        const perguntas = cenarios.map((cenario) => {

            return {
                titulo: cenario.titulo,
                dificuldade: cenario.dificuldade,
                pergunta: cenario.perguntas[0]
            };

        });

        res.json(perguntas);

    } catch (error) {

        res.status(500).json({
            erro: 'Erro ao buscar quiz'
        });

    }
}

module.exports = {
    buscarQuizAleatorio
};