const path = require("path");
const express = require("express");
const produtosRouter = require("./routes/produtos");

const app = express();
const PORT = process.env.PORT || 3000;

// Faz o parse de JSON e de formulários (application/x-www-form-urlencoded).
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Página de teste com Tailwind.
app.use(express.static(path.join(__dirname, "..", "public")));

// Rota de produtos (inclui POST /produtos com o middleware de validação).
app.use("/produtos", produtosRouter);

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
