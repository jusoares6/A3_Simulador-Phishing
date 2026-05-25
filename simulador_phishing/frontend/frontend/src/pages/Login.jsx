import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import api from '../services/api';

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    async function handleLogin(e) {

        e.preventDefault();

        try {

            await api.post('/usuarios', {
                email,
                password
            });

            localStorage.setItem('email', email);

            navigate('/quiz');

        } catch (error) {

            alert('Erro ao realizar login');
        }
    }

    return (

        <div style={styles.container}>

            <form
                onSubmit={handleLogin}
                style={styles.form}
            >

                <h1 style={styles.title}>
                    Simulador de Phishing
                </h1>

                <input
                    type="email"
                    placeholder="Email"
                    style={styles.input}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Senha"
                    style={styles.input}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button style={styles.button}>
                    Entrar
                </button>

            </form>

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

    form: {
        backgroundColor: '#1e293b',
        padding: '40px',
        borderRadius: '12px',
        width: '350px',
        display: 'flex',
        flexDirection: 'column',
        gap: '15px'
    },

    title: {
        color: 'white',
        textAlign: 'center'
    },

    input: {
        padding: '12px',
        borderRadius: '8px',
        border: 'none'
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

export default Login;