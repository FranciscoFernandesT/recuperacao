function logMiddleware(req, res, next) {
  console.log(`${req.method} ${req.url} --- ${new Date().toLocaleString()}`);

  next();
}
const senhaGeral = "1234";

function MiddlewareDeSenha(req, res, next) {
  const senhaFornecida = req.headers['senha'];

  if (!senhaFornecida) {
    return res.status(401).json({ erro: "Insira senha." });
  }

  if (senhaFornecida !== senhaGeral) {
    return res.status(400).json({ erro: "Senha incorreta. Acesso negado." });
  }

  next();
}

module.exports = {
  logMiddleware,
  MiddlewareDeSenha
};
