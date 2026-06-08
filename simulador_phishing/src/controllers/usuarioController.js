const Usuario = require('../models/usuario');
const Tentativa = require('../models/tentativa');

async function criarUsuario(req, res) {
    try {
        const { nome, email, cargo } = req.body;

        const usuarioExistente = await Usuario.findOne({ email });

        if (usuarioExistente) {
            return res.status(409).json({
                erro: 'E-mail já cadastrado'
            });
        }

        const usuario = await Usuario.create({
            nome,
            email,
            cargo
        });

        res.status(201).json(usuario);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            erro: 'Erro ao criar usuário'
        });
    }
}

async function listarRanking(req, res) {
    try {
        const ranking = await Usuario.find()
            .sort({
                score: -1,
                dificuldadeScore: -1
            })
            .lean();

        const tentativas = await Tentativa.aggregate([
            {
                $group: {
                    _id: '$usuarioId',
                    total: { $sum: 1 }
                }
            }
        ]);

        const tentativasPorUsuario = new Map(
            tentativas.map((item) => [
                String(item._id),
                item.total
            ])
        );

        const rankingComTentativas = ranking.map((usuario) => ({
            ...usuario,
            tentativas: tentativasPorUsuario.get(String(usuario._id)) || 0
        }));

        res.json(rankingComTentativas);
    } catch (error) {
        res.status(500).json({
            erro: 'Erro ao buscar ranking'
        });
    }
}

async function atualizarScore(req, res) {
    try {
        const {
            id,
            score,
            dificuldadeScore = 0,
            totalPerguntas = 10
        } = req.body;

        const usuario = await Usuario.findById(id);

        if (!usuario) {
            return res.status(404).json({
                erro: 'Usuário não encontrado'
            });
        }

        let nivel = '';

        if (score <= 3) {
            nivel = 'Alto Risco';
        } else if (score <= 7) {
            nivel = 'Atenção';
        } else {
            nivel = 'Consciente';
        }

        const deveAtualizarScore = score > usuario.score;
        const deveAtualizarDesempate =
            score === usuario.score &&
            dificuldadeScore > (usuario.dificuldadeScore || 0);

        if (deveAtualizarScore || deveAtualizarDesempate) {
            usuario.score = score;
            usuario.dificuldadeScore = dificuldadeScore;
            usuario.nivel = nivel;
            await usuario.save();
        }

        await Tentativa.create({
            usuarioId: usuario._id,
            nome: usuario.nome,
            email: usuario.email,
            pontuacao: score,
            totalPerguntas,
            dificuldadeScore,
            percentual: (score / totalPerguntas) * 100,
            nivel
        });

        res.json(usuario);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            erro: 'Erro ao atualizar score'
        });
    }
}

module.exports = {
    criarUsuario,
    listarRanking,
    atualizarScore
};