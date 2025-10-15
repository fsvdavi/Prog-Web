var express = require('express');
var router = express.Router();

/* Página inicial */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Página Inicial', message: 'Bem-vindo à página inicial!' });
});

/* Página About */
router.get('/about', function(req, res) {
  res.render('about', { title: 'Sobre', message: 'Esta é a página About.' });
});

/* Página Data (POST) */
router.post('/data', function(req, res) {
  res.render('data', { title: 'Data', message: 'Requisição POST recebida com sucesso!' });
});

module.exports = router;
