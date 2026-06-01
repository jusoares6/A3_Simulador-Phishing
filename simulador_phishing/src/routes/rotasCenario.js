const express = require('express');

const router = express.Router();

const {
    buscarQuizAleatorio
} = require('../controllers/cenarioController');

router.get('/quiz', buscarQuizAleatorio);

module.exports = router;