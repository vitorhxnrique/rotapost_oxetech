// Middleware de validação para a rota POST /produtos
//
// Regras:
//  - Nome:  barra a requisição se estiver vazio.
//  - Preço: barra se não for um número maior que zero.
//  - Erro:  responde com Status 400.
//  - Tudo OK: chama next().

function validarProduto(req, res, next) {
  const { nome, preco } = req.body ?? {};
  const erros = [];

  // Campo Nome: não pode ser vazio (nem só espaços em branco).
  if (typeof nome !== "string" || nome.trim() === "") {
    erros.push("O campo 'nome' é obrigatório e não pode estar vazio.");
  }

  // Campo Preço: precisa ser um número maior que zero.
  // Number(preco) cobre tanto número quanto string numérica vinda de um form.
  const precoNumerico = Number(preco);
  if (
    preco === undefined ||
    preco === null ||
    preco === "" ||
    Number.isNaN(precoNumerico) ||
    precoNumerico <= 0
  ) {
    erros.push("O campo 'preco' deve ser um número maior que zero.");
  }

  // Se houver qualquer erro, barra a requisição com Status 400.
  if (erros.length > 0) {
    return res.status(400).json({ erros });
  }

  // Tudo certo: segue para o próximo handler.
  next();
}

module.exports = validarProduto;
