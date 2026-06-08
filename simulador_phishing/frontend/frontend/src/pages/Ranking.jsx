import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import api from '../services/api';

function Ranking() {

    const navigate = useNavigate();

    const [ranking, setRanking] = useState([]);

    useEffect(() => {

        async function carregarRanking() {

            try {

                const response = await api.get('/usuarios/ranking');

                setRanking(response.data);

            } catch (error) {

                alert('Erro ao carregar ranking');
            }
        }

        carregarRanking();

    }, []);

    function getMedal(index) {

        if (index === 0) return '🥇';
        if (index === 1) return '🥈';
        if (index === 2) return '🥉';

        return '🏅';
    }

    function getNivelStyle(nivel) {

        if (nivel === 'Alto Risco') return styles.highRisk;
        if (nivel === 'Atenção') return styles.warning;
        if (nivel === 'Consciente') return styles.safe;

        return styles.neutralLevel;
    }

    return (

        <div style={styles.container}>

            <div style={styles.glow} />

            <div style={styles.card}>

                <div style={styles.header}>

                    <span style={styles.badge}>
                        ScamShield
                    </span>

                    <h1 style={styles.title}>
                        Ranking de Conscientização
                    </h1>

                    <p style={styles.subtitle}>
                        Usuários com melhor desempenho
                        na simulação de phishing
                    </p>

                </div>

                <div style={styles.list}>

                    {ranking.map((usuario, index) => (

                        <div
                            key={usuario._id}
                            style={{
                                ...styles.player,
                                ...(index === 0 && styles.firstPlace)
                            }}
                        >

                            <div style={styles.left}>

                                <div style={styles.position}>
                                    {getMedal(index)}
                                </div>

                                <div>

                                    <div style={styles.name}>
                                        {usuario.nome}
                                    </div>

                                    <div style={styles.role}>
                                        {usuario.cargo || 'Cargo não informado'}
                                    </div>

                                    <div style={styles.email}>
                                        {usuario.email}
                                    </div>

                                </div>

                            </div>

                            <div style={styles.score}>

                                <strong>
                                    {usuario.score} {usuario.score === 1 ? 'ponto' : 'pontos'}
                                </strong>

                                <small
                                    style={{
                                        ...styles.level,
                                        ...getNivelStyle(usuario.nivel)
                                    }}
                                >
                                    {usuario.nivel || 'Sem nível'}
                                </small>

                                <small style={styles.attempts}>
                                    {usuario.tentativas ?? 0} {(usuario.tentativas ?? 0) === 1 ? 'tentativa' : 'tentativas'}
                                </small>

                            </div>

                        </div>

                    ))}

                </div>

                <button
                    style={styles.button}
                    onClick={() => navigate('/menu')}
                >
                    Voltar
                </button>

            </div>

        </div>
    );
}

const styles = {
    container: {
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background:
            'linear-gradient(135deg, #020617, #0f172a, #111827)',
        position: 'relative',
        overflow: 'hidden',
        padding: '40px'
    },

    glow: {
        position: 'absolute',
        width: '800px',
        height: '800px',
        background: '#2563eb',
        opacity: 0.15,
        filter: 'blur(180px)',
        borderRadius: '50%'
    },

    card: {
        width: '760px',
        padding: '40px',
        borderRadius: '28px',
        background: 'rgba(15, 23, 42, 0.85)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: '0 20px 60px rgba(0,0,0,0.45)',
        zIndex: 2
    },

    header: {
        textAlign: 'center',
        marginBottom: '35px'
    },

    badge: {
        backgroundColor: 'rgba(37,99,235,0.15)',
        color: '#60a5fa',
        padding: '8px 16px',
        borderRadius: '999px',
        fontSize: '13px'
    },

    title: {
        color: 'white',
        marginTop: '20px',
        marginBottom: '10px',
        fontSize: '36px'
    },

    subtitle: {
        color: '#94a3b8',
        lineHeight: 1.5
    },

    list: {
        display: 'flex',
        flexDirection: 'column',
        gap: '16px'
    },

    player: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '24px',
        padding: '20px',
        borderRadius: '18px',
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.05)',
        transition: '0.3s'
    },

    firstPlace: {
        border: '1px solid rgba(250,204,21,0.4)',
        boxShadow: '0 0 25px rgba(250,204,21,0.15)'
    },

    left: {
        display: 'flex',
        alignItems: 'center',
        gap: '18px',
        minWidth: 0
    },

    position: {
        fontSize: '32px'
    },

    name: {
        color: 'white',
        fontSize: '18px',
        fontWeight: 'bold'
    },

    role: {
        color: '#cbd5e1',
        marginTop: '4px',
        fontSize: '14px',
        fontWeight: '600'
    },

    email: {
        color: '#94a3b8',
        marginTop: '4px',
        fontSize: '14px'
    },

    score: {
        color: '#60a5fa',
        fontWeight: 'bold',
        fontSize: '18px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: '6px',
        minWidth: '150px'
    },

    level: {
        padding: '5px 10px',
        borderRadius: '999px',
        fontSize: '13px',
        fontWeight: '700'
    },

    highRisk: {
        backgroundColor: 'rgba(239,68,68,0.14)',
        color: '#f87171',
        border: '1px solid rgba(239,68,68,0.25)'
    },

    warning: {
        backgroundColor: 'rgba(250,204,21,0.14)',
        color: '#facc15',
        border: '1px solid rgba(250,204,21,0.25)'
    },

    safe: {
        backgroundColor: 'rgba(34,197,94,0.14)',
        color: '#4ade80',
        border: '1px solid rgba(34,197,94,0.25)'
    },

    neutralLevel: {
        backgroundColor: 'rgba(148,163,184,0.14)',
        color: '#cbd5e1',
        border: '1px solid rgba(148,163,184,0.25)'
    },

    attempts: {
        color: '#93c5fd',
        fontSize: '14px',
        fontWeight: '600'
    },

    button: {
        width: '100%',
        marginTop: '30px',
        padding: '16px',
        borderRadius: '16px',
        border: 'none',
        background:
            'linear-gradient(135deg, #2563eb, #3b82f6)',
        color: 'white',
        fontWeight: 'bold',
        fontSize: '15px',
        cursor: 'pointer',
        boxShadow: '0 10px 30px rgba(37,99,235,0.35)'
    }
};

export default Ranking;