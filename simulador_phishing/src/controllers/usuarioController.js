const Usuario = require('../models/usuario');

async function criarUsuario(req, res) {
  try {

    const { nome, email } = req.body;

    const usuario = await Usuario.create({
      nome,
      email
    });

    res.status(201).json(usuario);

  } catch (error) {

    res.status(500).json({
      erro: 'Erro ao criar usuário'
    });

  }
}

async function listarRanking(req, res) {

  try {

    const ranking = await Usuario.find()
      .sort({ score: -1 });

    res.json(ranking);

  } catch (error) {

    res.status(500).json({
      erro: 'Erro ao buscar ranking'
    });

  }
}

async function atualizarScore(req, res) {

    try {

        const { id, score } = req.body;

        const usuario = await Usuario.findByIdAndUpdate(
            id,
            { score },
            { new: true }
        );

        res.json(usuario);

    } catch (error) {

        res.status(500).json({
            erro: 'Erro ao atualizar score'
        });

    }
}

module.exports = {
    criarUsuario,
    listarRanking,
    atualizarScore
};