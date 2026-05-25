const Usuario = require('../models/usuario');

module.exports = {

    async create(req, res) {

        try {

            const { email, password } = req.body;

            const usuarioExistente = await Usuario.findOne({ email });

            if (usuarioExistente) {

                return res.json(usuarioExistente);
            }

            const usuario = await Usuario.create({
                email,
                password
            });

            return res.json(usuario);

        } catch (error) {

            return res.status(500).json({
                error: 'Erro ao criar usuário'
            });
        }
    },

    async updateScore(req, res) {

        try {

            const { email, score } = req.body;

            const usuario = await Usuario.findOneAndUpdate(
                { email },
                { score },
                { new: true }
            );

            return res.json(usuario);

        } catch (error) {

            return res.status(500).json({
                error: 'Erro ao atualizar score'
            });
        }
    },

    async ranking(req, res) {

        try {

            const usuarios = await Usuario.find()
                .sort({ score: -1 });

            return res.json(usuarios);

        } catch (error) {

            return res.status(500).json({
                error: 'Erro ao buscar ranking'
            });
        }
    }
};