const Cenario = require('../models/cenario');

async function buscarQuizAleatorio(req, res) {
    try {
        const cenarios = await Cenario.aggregate([
            { $sample: { size: 10 } }
        ]);

        const quiz = cenarios.map((cenario) => {
            return {
                titulo: cenario.titulo,
                categoria: cenario.categoria, 
                dificuldade: cenario.dificuldade,
                perguntas: cenario.perguntas || []
            };
        });

        res.json(quiz);
    } catch (error) {
        console.error('Erro ao buscar quiz:', error);
        res.status(500).json({
            erro: 'Erro ao buscar quiz'
        });
    }
}

module.exports = {
    buscarQuizAleatorio
};