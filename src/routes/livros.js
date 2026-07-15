const express = require("express");
const { LivrosController } = require("../controllers/LivrosController");
const { MiddlewareDeSenha } = require("../middlewares/log"); 

const livrosRouter = express.Router();

livrosRouter.get("/:id", MiddlewareDeSenha, new LivrosController().buscarLivroPeloId);
livrosRouter.put("/:id", MiddlewareDeSenha, new LivrosController().atualizarLivroPeloId);
livrosRouter.post("/", MiddlewareDeSenha, (req, res) => new LivrosController().adicionarLivro(req, res));
livrosRouter.delete("/:id", MiddlewareDeSenha, new LivrosController().deletarLivroPeloId);

module.exports = {
  livrosRouter,
};
