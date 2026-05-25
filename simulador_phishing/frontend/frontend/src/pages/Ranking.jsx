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

    return (

        <div style={styles.container}>

            <div style={styles.card}>

                <h1>
                    Ranking
                </h1>

                {ranking.map((usuario, index) => (

                    <div
                        key={usuario._id}
                        style={styles.player}
                    >

                        <span>
                            {index + 1}º - {usuario.email}
                        </span>

                        <strong>
                            {usuario.score} pts
                        </strong>

                    </div>

                ))}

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
        width: '450px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px'
    },

    player: {
        display: 'flex',
        justifyContent: 'space-between',
        padding: '10px',
        backgroundColor: '#f1f5f9',
        borderRadius: '8px'
    },

    button: {
        marginTop: '20px',
        padding: '12px',
        border: 'none',
        borderRadius: '8px',
        backgroundColor: '#2563eb',
        color: 'white',
        cursor: 'pointer'
    }
};

export default Ranking;