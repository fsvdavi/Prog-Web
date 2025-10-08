
const express = require('express');
const router = express.Router();

// Rota principal
router.get('/', (req, res) => {
  res.send(`
    <h1>Página Inicial</h1>
    <ul>
      <li><a href="/about">Sobre</a></li>
      <li><a href="/users">Usuários</a></li>
      <li><a href="/users/signin">Sign In</a></li>
      <li><a href="/data">Data (POST)</a></li>
    </ul>
  `);
});

// Rota /about
router.get('/about', (req, res) => {
  res.send('<h1>Sobre</h1><a href="/">Voltar</a>');
});

// Rota /data (POST)
router.post('/data', (req, res) => {
  res.send('<h1>Rota /data atendendo POST</h1><a href="/">Voltar</a>');
});

module.exports = router;
