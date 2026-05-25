import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import api from '../services/api';

function Quiz() {

    const navigate = useNavigate();

    const questions = [

        {
            question: 'Um email pedindo sua senha é confiável?',
            options: ['Sim', 'Não'],
            answer: 'Não'
        },

        {
            question: 'Links desconhecidos podem ser perigosos?',
            options: ['Sim', 'Não'],
            answer: 'Sim'
        },

        {
            question: 'Devo clicar em anexos de remetentes desconhecidos?',
            options: ['Sim', 'Não'],
            answer: 'Não'
        }
    ];

    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);

    async function handleAnswer(option) {

        let newScore = score;

        if (option === questions[currentQuestion].answer) {
            newScore += 1;
            setScore(newScore);
        }

        const nextQuestion = currentQuestion + 1;

        if (nextQuestion < questions.length) {

            setCurrentQuestion(nextQuestion);

        } else {

            try {

                const email = localStorage.getItem('email');

                await api.put('/usuarios/score', {
                    email,
                    score: newScore
                });

                navigate('/menu', {
                    state: {
                        score: newScore,
                        total: questions.length
                    }
                });

            } catch (error) {

                alert('Erro ao salvar pontuação');
            }
        }
    }

    return (

        <div style={styles.container}>

            <div style={styles.card}>

                <h2>
                    {questions[currentQuestion].question}
                </h2>

                <div style={styles.options}>

                    {questions[currentQuestion].options.map((option) => (

                        <button
                            key={option}
                            style={styles.button}
                            onClick={() => handleAnswer(option)}
                        >
                            {option}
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
        backgroundColor: '#0f172a'
    },

    card: {
        backgroundColor: 'white',
        padding: '40px',
        borderRadius: '12px',
        width: '500px',
        textAlign: 'center'
    },

    options: {
        marginTop: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px'
    },

    button: {
        padding: '12px',
        borderRadius: '8px',
        border: 'none',
        backgroundColor: '#2563eb',
        color: 'white',
        cursor: 'pointer'
    }
};

export default Quiz;