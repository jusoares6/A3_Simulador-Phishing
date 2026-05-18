const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

const rotasCenario = require('./routes/rotasCenario');
const rotasUsuario = require('./routes/rotasUsuario');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(`Recebido: ${req.method} ${req.url}`);
  next();
});

app.use('/api/cenarios', rotasCenario);
app.use('/api/usuarios', rotasUsuario);

// Rota base para teste
app.get('/', (req, res) => {
  res.send('API do Simulador de Phishing Rodando!');
});

module.exports = app;