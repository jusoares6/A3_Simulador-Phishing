import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import api from '../services/api';

function Quiz() {

    const navigate = useNavigate();

    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [dificuldadeScore, setDificuldadeScore] = useState(0);
    const [questions, setQuestions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        async function carregarQuiz() {

            try {

                const response =
                    await api.get('/cenarios/quiz');

                const perguntasEmbaralhadas = response.data.map((cenario) => ({
                    ...cenario,
                    pergunta: {
                        ...cenario.pergunta,
                        alternativas: [...cenario.pergunta.alternativas]
                            .sort(() => Math.random() - 0.5)
                    }
                }));

                setQuestions(perguntasEmbaralhadas);

            } catch (error) {

                alert('Erro ao carregar quiz');

            } finally {

                setLoading(false);
            }
        }

        carregarQuiz();

    }, []);

    function getPesoDificuldade(dificuldade) {

        const dificuldadeNormalizada = dificuldade
            ?.normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase();

        if (dificuldadeNormalizada === 'facil') return 1;
        if (dificuldadeNormalizada === 'medio') return 2;
        if (dificuldadeNormalizada === 'dificil') return 3;

        return 1;
    }

    function getDifficultyStyle(dificuldade) {

        const dificuldadeNormalizada = dificuldade
            ?.normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase();

        if (dificuldadeNormalizada === 'facil') {
            return styles.easyBadge;
        }

        if (dificuldadeNormalizada === 'medio') {
            return styles.mediumBadge;
        }

        if (dificuldadeNormalizada === 'dificil') {
            return styles.hardBadge;
        }

        return styles.mediumBadge;
    }

    async function handleAnswer(option) {

        let newScore = score;
        let newDificuldadeScore = dificuldadeScore;

        const alternativaCorreta =
            questions[currentQuestion]
                .pergunta
                .alternativas
                .find((alt) => alt.correta);

        if (option === alternativaCorreta.texto) {

            newScore += 1;
            newDificuldadeScore += getPesoDificuldade(
                questions[currentQuestion].dificuldade
            );

            setScore(newScore);
            setDificuldadeScore(newDificuldadeScore);
        }

        const nextQuestion = currentQuestion + 1;

        if (nextQuestion < questions.length) {

            setCurrentQuestion(nextQuestion);

        } else {

            try {

                const usuario = JSON.parse(
                    localStorage.getItem('usuario')
                );

                await api.put('/usuarios/score', {
                    id: usuario._id,
                    score: newScore,
                    dificuldadeScore: newDificuldadeScore,
                    totalPerguntas: questions.length
                });

                localStorage.setItem(
                    'ultimoResultado',
                    JSON.stringify({
                        score: newScore,
                        dificuldadeScore: newDificuldadeScore,
                        total: questions.length
                    })
                );

                navigate('/ranking');

            } catch (error) {

                alert('Erro ao salvar pontuação');
            }
        }
    }

    const progress =
        ((currentQuestion + 1) / questions.length) * 100;

    if (loading) {

        return (

            <div style={styles.container}>

                <h1 style={{ color: 'white' }}>
                    Carregando simulação...
                </h1>

            </div>
        );
    }

    return (

        <div style={styles.container}>

            <div style={styles.glow} />

            <div style={styles.card}>

                <div style={styles.top}>

                    <div style={styles.badges}>

                        <span style={styles.badge}>
                            Questão {currentQuestion + 1}
                        </span>

                        <span
                            style={{
                                ...styles.difficultyBadge,
                                ...getDifficultyStyle(questions[currentQuestion].dificuldade)
                            }}
                        >
                            {questions[currentQuestion].dificuldade}
                        </span>

                    </div>

                    <span style={styles.score}>
                        Pontuação: {score}
                    </span>

                </div>

                <div style={styles.progressBar}>

                    <div
                        style={{
                            ...styles.progress,
                            width: `${progress}%`
                        }}
                    />

                </div>

                <h2 style={styles.question}>
                    {questions[currentQuestion].pergunta.texto}
                </h2>

                <div style={styles.options}>
                    {questions[currentQuestion]
                        .pergunta
                        .alternativas
                        .map((option) => (

                            <button
                                key={option.texto}
                                style={styles.button}
                                onClick={() => handleAnswer(option.texto)}
                            >
                                {option.texto}
                            </button>
                        ))}

                </div>

            </div>

        </div>
    );
}

const styles = {

    container: {
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background:
            'linear-gradient(135deg, #020617, #0f172a, #111827)',
        overflow: 'hidden',
        position: 'relative'
    },

    glow: {
        position: 'absolute',
        width: '700px',
        height: '700px',
        background: '#2563eb',
        opacity: 0.15,
        filter: 'blur(180px)',
        borderRadius: '50%'
    },

    card: {
        width: '550px',
        padding: '40px',
        borderRadius: '24px',
        background: 'rgba(15, 23, 42, 0.85)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: '0 20px 60px rgba(0,0,0,0.45)',
        zIndex: 2
    },

    top: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px',
        gap: '16px'
    },

    badges: {
        display: 'flex',
        gap: '10px',
        alignItems: 'center'
    },

    badge: {
        backgroundColor: 'rgba(37,99,235,0.15)',
        color: '#60a5fa',
        padding: '8px 16px',
        borderRadius: '999px',
        fontSize: '13px'
    },

    difficultyBadge: {
        padding: '8px 16px',
        borderRadius: '999px',
        fontSize: '13px',
        fontWeight: '600'
    },

    easyBadge: {
        backgroundColor: 'rgba(34,197,94,0.14)',
        color: '#4ade80',
        border: '1px solid rgba(34,197,94,0.25)'
    },

    mediumBadge: {
        backgroundColor: 'rgba(250,204,21,0.14)',
        color: '#facc15',
        border: '1px solid rgba(250,204,21,0.25)'
    },

    hardBadge: {
        backgroundColor: 'rgba(239,68,68,0.14)',
        color: '#f87171',
        border: '1px solid rgba(239,68,68,0.25)'
    },

    score: {
        color: '#94a3b8',
        whiteSpace: 'nowrap'
    },

    progressBar: {
        width: '100%',
        height: '10px',
        backgroundColor: 'rgba(255,255,255,0.06)',
        borderRadius: '999px',
        overflow: 'hidden',
        marginBottom: '35px'
    },

    progress: {
        height: '100%',
        background:
            'linear-gradient(90deg, #2563eb, #60a5fa)',
        transition: '0.4s'
    },

    question: {
        color: 'white',
        fontSize: '28px',
        marginBottom: '30px',
        lineHeight: 1.4
    },

    options: {
        display: 'flex',
        flexDirection: 'column',
        gap: '16px'
    },

    button: {
        padding: '18px',
        borderRadius: '16px',
        border: '1px solid rgba(255,255,255,0.06)',
        background: 'rgba(255,255,255,0.04)',
        color: 'white',
        fontSize: '16px',
        cursor: 'pointer',
        transition: '0.3s'
    }
};

export default Quiz;