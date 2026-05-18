const express = require('express');
const router = express.Router();
const cenarioController = require('../controllers/cenarioController');

router.get('/', cenarioController.listarCenarios);

router.get('/:id', cenarioController.buscarCenarioPorId);

module.exports = router;