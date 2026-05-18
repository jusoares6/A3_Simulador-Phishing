const express = require('express');
const router = express.Router();
const usuarioController = require('../controllers/usuarioController');

router.post('/score', usuarioController.salvarScore);

module.exports = router;