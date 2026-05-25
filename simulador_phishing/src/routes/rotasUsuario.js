const express = require('express');

const routes = express.Router();

const usuarioController = require('../controllers/usuarioController');

routes.post('/', usuarioController.create);

routes.put('/score', usuarioController.updateScore);

routes.get('/ranking', usuarioController.ranking);

module.exports = routes;