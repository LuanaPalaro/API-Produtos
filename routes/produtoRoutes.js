const express = require('express'); 
const router = express.Router(); 
const produtoConroller = require('../produtoController.js'); 

// Lista todos os usuários
router.get('/',produtoController.getprodutos); 

// Busca usuários por nome ou id
router.get('/buscar',produtoController.searchprodutos); 
 
// Cria um novo usuário (espera nome, cpf, email, telefone no body)
router.post('/', produtoController.createproduto); 
 
// Atualiza um usuário pelo ID (espera nome, cpf, email, telefone no body)
router.put('/:id', produtoController.updateproduto); 
 
// Remove um usuário pelo ID
router.delete('/:id', produtoController.deleteproduto); 
 
module.exports = router;