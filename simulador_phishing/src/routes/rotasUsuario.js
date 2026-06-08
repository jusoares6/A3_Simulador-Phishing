const express = require('express');
const router = express.Router();

const {
    criarUsuario,
    listarRanking,
    atualizarScore
} = require('../controllers/usuarioController');

const validarCadastro = (req, res, next) => {
    const { nome, email, cargo } = req.body;

    if (!nome || !email || !cargo) {
        return res.status(400).json({
            erro: 'Nome, Email e Cargo são obrigatórios.'
        });
    }

    next();
};

router.post('/', validarCadastro, criarUsuario);
router.get('/ranking', listarRanking);
router.put('/score', atualizarScore);

module.exports = router;