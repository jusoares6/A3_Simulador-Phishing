const Usuario = require('../models/usuario');

exports.salvarScore = async (req, res) => {
  try {
    const novo = new Usuario(req.body);
    await novo.save();
    res.status(201).json(novo);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};