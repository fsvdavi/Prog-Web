
const express = require('express');
const router = express.Router();

// /users
router.get('/', (req, res) => {
  res.send('<h1>Página de Usuários</h1><a href="/">Voltar</a>');
});

// /users/signin
router.get('/signin', (req, res) => {
  res.send('<h1>Sign In</h1><p>Use /users/:userid para logar</p><a href="/">Voltar</a>');
});

// /users/signup
router.get('/signup', (req, res) => {
  res.send('<h1>Sign Up</h1><a href="/">Voltar</a>');
});

// /users/:userid
router.get('/:userid', (req, res) => {
  const userid = req.params.userid;

  if (!userid) {
    return res.redirect('/users/signup');
  }

  res.send(`<h1>Bem-vindo, ${userid}!</h1><a href="/">Voltar</a>`);
});

module.exports = router;
