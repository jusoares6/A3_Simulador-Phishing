const express = require('express');
const router = express.Router();
const { criarUsuario, listarRanking, atualizarScore } = require('../controllers/usuarioController');

const validarCadastro = (req, res, next) => {
    const { nome, email } = req.body;
    if (!nome || !email) {
        return res.status(400).json({ erro: 'Nome e Email são obrigatórios.' });
    }
    next();
};

router.post('/', validarCadastro, criarUsuario);
router.get('/ranking', listarRanking);
router.put('/score', atualizarScore);

module.exports = router;