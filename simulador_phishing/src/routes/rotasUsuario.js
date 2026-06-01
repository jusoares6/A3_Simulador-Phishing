const express = require('express');

const router = express.Router();

const {
    criarUsuario,
    listarRanking,
    atualizarScore
} = require('../controllers/usuarioController');

router.post('/', criarUsuario);

router.get('/ranking', listarRanking);

router.put('/score', atualizarScore);

module.exports = router;