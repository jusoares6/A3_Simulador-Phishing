import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import api from '../services/api';

function Login() {

    const navigate = useNavigate();

    const [nome, setNome] = useState('');
    const [cargo, setCargo] = useState('');
    const [email, setEmail] = useState('');

    async function iniciarSimulacao(e) {

        e.preventDefault();

        try {

            const response = await api.post('/usuarios', {
                nome,
                cargo,
                email
            });

            localStorage.setItem(
                'usuario',
                JSON.stringify(response.data)
            );

            navigate('/quiz');
        } catch (error) {

            if (error.response?.status === 409) {
                alert('Este e-mail já está cadastrado.');
            } else {
                alert('Erro ao iniciar simulação.');
            }
        }
    }

    return (

        <div style={styles.container}>

            <div style={styles.overlay} />

            <div style={styles.card}>

                <div style={styles.badge}>
                    ScamShield
                </div>

                <h1 style={styles.title}>
                    Quiz Simulador de Phishing
                </h1>

                <p style={styles.subtitle}>
                    Quiz educacional para conscientização
                    em segurança da informação
                </p>

                <form
                    onSubmit={iniciarSimulacao}
                    style={styles.form}
                >

                    <input
                        type="text"
                        placeholder="Nome completo"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        style={styles.input}
                        required
                    />

                    <input
                        type="text"
                        placeholder="Cargo"
                        value={cargo}
                        onChange={(e) => setCargo(e.target.value)}
                        style={styles.input}
                        required
                    />

                    <input
                        type="email"
                        placeholder="E-mail"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={styles.input}
                        required
                    />

                    <button
                        type="submit"
                        style={styles.button}
                    >
                        Iniciar Simulação
                    </button>

                </form>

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
        background: 'linear-gradient(135deg, #020617, #0f172a, #1e293b)',
        position: 'relative',
        overflow: 'hidden'
    },

    overlay: {
        position: 'absolute',
        width: '700px',
        height: '700px',
        background: '#2563eb',
        filter: 'blur(180px)',
        opacity: 0.2,
        borderRadius: '50%'
    },

    card: {
        width: '420px',
        padding: '45px',
        borderRadius: '24px',
        background: 'rgba(15, 23, 42, 0.85)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
        zIndex: 2,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
    },

    badge: {
        backgroundColor: 'rgba(37,99,235,0.15)',
        color: '#60a5fa',
        padding: '8px 16px',
        borderRadius: '999px',
        fontSize: '13px',
        marginBottom: '20px',
        border: '1px solid rgba(96,165,250,0.2)'
    },

    title: {
        color: 'white',
        fontSize: '36px',
        marginBottom: '12px',
        textAlign: 'center'
    },

    subtitle: {
        color: '#94a3b8',
        textAlign: 'center',
        marginBottom: '35px',
        lineHeight: 1.5
    },

    form: {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '18px'
    },

    input: {
        padding: '16px',
        borderRadius: '14px',
        border: '1px solid rgba(255,255,255,0.08)',
        backgroundColor: 'rgba(255,255,255,0.04)',
        color: 'white',
        fontSize: '15px',
        outline: 'none'
    },

    button: {
        marginTop: '10px',
        padding: '16px',
        borderRadius: '14px',
        border: 'none',
        background: 'linear-gradient(135deg, #2563eb, #3b82f6)',
        color: 'white',
        fontWeight: 'bold',
        fontSize: '15px',
        cursor: 'pointer',
        transition: '0.3s',
        boxShadow: '0 10px 30px rgba(37,99,235,0.35)'
    }
};

export default Login;