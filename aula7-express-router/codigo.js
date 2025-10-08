
const express = require('express');
const app = express();
const port = 3000;

// Importar routers
const mainRoutes = require('./routes/rotaPrincipal');
const userRoutes = require('./routes/rotaUsuario');

// Middleware global (log de acesso)
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleString()}] Acesso em: ${req.url} | Método: ${req.method}`);
  next();
});

// Usar os routers
app.use('/', mainRoutes);
app.use('/users', userRoutes);

// Erro 404
app.use((req, res) => {
  res.status(404).send('<h1>Erro 404: Página não encontrada</h1><a href="/">Ir para o Início</a>');
});

// Iniciar
app.listen(port, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${port}`);
});
