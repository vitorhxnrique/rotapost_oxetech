const express = require("express");
const validarProduto = require("../middlewares/validarProduto");

const router = express.Router();

// Armazenamento em memória só para demonstração.
const produtos = [];

// O middleware validarProduto roda ANTES do handler.
// Se a validação falhar, ele responde 400 e o handler nem é executado.
router.post("/", validarProduto, (req, res) => {
  const { nome, preco } = req.body;

  const produto = {
    id: produtos.length + 1,
    nome: nome.trim(),
    preco: Number(preco),
  };

  produtos.push(produto);

  res.status(201).json({
    mensagem: "Produto cadastrado com sucesso.",
    produto,
  });
});

router.get("/", (_req, res) => {
  res.json(produtos);
});

module.exports = router;
