const Cenario = require('../models/cenario');

exports.listarCenarios = async (req, res) => {
  try {

    const cenarios = await Cenario.find();

    res.status(200).json(cenarios);

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }
};

exports.buscarCenarioPorId = async (req, res) => {
  try {

    const cenario = await Cenario.findById(req.params.id);

    if (!cenario) {
      return res.status(404).json({
        error: 'Cenário não encontrado'
      });
    }

    res.status(200).json(cenario);

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }
};