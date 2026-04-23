const express = require('express');
const app = express();
const produtoRoutes = require('./routes/produtoRoutes');

app.use(express.json());

app.use('/clientes', userRoutes);

app.listen(3000, ()=>{
    console.log('Servidor rodando em http://localhost:3000/clientes')
});