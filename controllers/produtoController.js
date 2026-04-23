const productModel = require('../models/produtoModel.js');

exports.getProducts = async (req, res) => {
try {
const produtos = await productModel.findAll();
res.json(produtos);
} catch (err) {
console.error('Erro ao buscar produtos:', err);
res.status(500).json({ error: 'Erro interno ao buscar produtos' });
}
};

exports.searchProducts = async (req, res) => {
const { tipo, valor } = req.query;

if (!tipo || !valor) {
return res.status(400).json({ error: 'Parâmetros tipo e valor são obrigatórios.' });
}

if (tipo !== 'nome' && tipo !== 'id') {
return res.status(400).json({ error: 'Tipo deve ser "nome" ou "id".' });
}

try {
let produtos;
if (tipo === 'nome') {
produtos = await productModel.findByName(valor);
} else {
produtos = await productModel.findById(parseInt(valor));
}
res.json(produtos);
} catch (err) {
console.error('Erro ao buscar produtos:', err);
res.status(500).json({ error: 'Erro interno ao buscar produtos' });
}
};

exports.createProduct = async (req, res) => {
const { nome, preco, descricao, estoque } = req.body;

if (!nome || !preco || !descricao || !estoque) {
return res.status(400).json({ error: 'Os campos nome, preco, descricao e estoque são obrigatórios.' });
}

try {
const newProduct = await productModel.create(nome, preco, descricao, estoque);
res.status(201).json(newProduct);
} catch (err) {
console.error('Erro ao criar produto:', err);
res.status(500).json({ error: 'Erro interno ao criar produto' });
}
};

exports.updateProduct = async (req, res) => {
const id = req.params.id;
const { nome, preco, descricao, estoque } = req.body;

if (!nome || !preco || !descricao || !estoque) {
return res.status(400).json({ error: 'Todos os campos são necessários para atualização.' });
}

try {
const updatedProduct = await productModel.update(id, nome, preco, descricao, estoque);

if (!updatedProduct) {
return res.status(404).json({ error: 'Produto não encontrado.' });
}

res.json(updatedProduct);
} catch (err) {
console.error('Erro ao atualizar produto:', err);
res.status(500).json({ error: 'Erro interno ao atualizar produto' });
}
};

exports.deleteProduct = async (req, res) => {
const { id } = req.params;

try {
const deletedProduct = await productModel.delete(id);

if (!deletedProduct) {
return res.status(404).json({ error: 'Produto não encontrado para exclusão.' });
}

res.json({ message: 'Produto removido com sucesso', product: deletedProduct });
} catch (err) {
console.error('Erro ao deletar produto:', err);
res.status(500).json({ error: 'Erro interno ao deletar produto' });
}
};