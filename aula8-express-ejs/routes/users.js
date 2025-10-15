var express = require('express');
var router = express.Router();

/* Página principal de usuários */
router.get('/', function(req, res) {
  res.render('users', { title: 'Usuários', message: 'Lista de usuários disponíveis.' });
});

/* Signin */
router.get('/signin', function(req, res) {
  res.render('signin', { title: 'Login', message: 'Página de login.' });
});

/* Signup */
router.get('/signup', function(req, res) {
  res.render('signup', { title: 'Cadastro', message: 'Crie sua conta.' });
});

/* User com ID */
router.get('/:userid', function(req, res) {
  const { userid } = req.params;
  if (!userid) {
    res.redirect('/users/signup');
  } else {
    res.render('user', { title: 'Usuário', message: `Bem-vindo, ${userid}!` });
  }
});

module.exports = router;
