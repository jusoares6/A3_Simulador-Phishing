import { useLocation, useNavigate } from 'react-router-dom';

function Menu() {

    const navigate = useNavigate();
    const location = useLocation();

    const score = location.state?.score || 0;
    const total = location.state?.total || 0;

    return (

        <div style={styles.container}>

            <div style={styles.card}>

                <h1>
                    Quiz Finalizado
                </h1>

                <h2>
                    Pontuação: {score}/{total}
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
        backgroundColor: '#0f172a'
    },

    card: {
        backgroundColor: 'white',
        padding: '40px',
        borderRadius: '12px',
        width: '400px',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        gap: '15px'
    },

    button: {
        padding: '12px',
        border: 'none',
        borderRadius: '8px',
        backgroundColor: '#2563eb',
        color: 'white',
        cursor: 'pointer'
    }
};

export default Menu;