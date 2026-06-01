import { useNavigate } from 'react-router-dom';

function Menu() {

    const navigate = useNavigate();

    const resultadoSalvo = JSON.parse(
        localStorage.getItem('ultimoResultado')
    );

    const score = resultadoSalvo?.score ?? 0;
    const total = resultadoSalvo?.total ?? 0;

    return (

        <div style={styles.container}>

            <div style={styles.glow} />

            <div style={styles.card}>

                <span style={styles.badge}>
                    ScamShield
                </span>

                <h1 style={styles.title}>
                    Quiz Finalizado
                </h1>

                <h2 style={styles.score}>
                    Pontuação:
                <span style={styles.scoreHighlight}>
                    {' '} {score}/{total}
                </span>
                </h2>

                <button
                    style={styles.button}
                    onClick={() => navigate('/quiz')}
                >
                    Fazer Quiz Novamente
                </button>

                <button
                    style={styles.button}
                    onClick={() => navigate('/ranking')}
                >
                    Ver Ranking
                </button>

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
        width: '500px',
        padding: '40px',
        borderRadius: '24px',
        background: 'rgba(15, 23, 42, 0.85)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: '0 20px 60px rgba(0,0,0,0.45)',
        zIndex: 2,
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px'
    },

    badge: {
        alignSelf: 'center',
        backgroundColor: 'rgba(37,99,235,0.15)',
        color: '#60a5fa',
        padding: '8px 16px',
        borderRadius: '999px',
        fontSize: '13px'
    },

    title: {
        color: 'white',
        fontSize: '34px',
        margin: 0
    },

    score: {
        color: '#94a3b8',
        fontSize: '22px',
        marginBottom: '10px'
    },

    scoreHighlight: {
        color: '#60a5fa',
        fontWeight: 'bold'
    },

    button: {
        padding: '18px',
        borderRadius: '16px',
        border: '1px solid rgba(255,255,255,0.06)',
        background:
            'linear-gradient(135deg, #2563eb, #3b82f6)',
        color: 'white',
        fontSize: '16px',
        fontWeight: 'bold',
        cursor: 'pointer',
        transition: '0.3s',
        boxShadow:
            '0 10px 30px rgba(37,99,235,0.35)'
    }
};

export default Menu;