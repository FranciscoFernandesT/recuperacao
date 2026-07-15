const { LivrosModel } = require("../models/LivrosModel");

class LivrosController {
  async buscarLivroPeloId(req, res) {
    const id = req.params.id;

    const livro = await new LivrosModel().buscarLivroPeloId(id);

    return res.status(200).json({
      livro: livro,
    });
  }

  async atualizarLivroPeloId(req, res) {
    const id = req.params.id;
    const dados = req.body;

    const livro = await new LivrosModel().atualizarLivroPeloId(id, dados);

    if (!livro) {
      return res.status(404).json({
        mensagem: "Livro não encontrado",
      });
    }

    return res.status(200).json({
      livroAtualizado: livro,
    });
  }

  async adicionarLivro(req, res) {
    try {
      const dados = req.body;
      const livro = await new LivrosModel().adicionarLivro(dados);
  
      return res.status(201).json({
        mensagem: "Livro cadastrado!",
        livroNovo: livro
      });

    } catch (erro) {
      return res.status(500).json({ 
        mensagem: "Erro ao cadastrar livro.",
      });
    }
  }
  
  async deletarLivroPeloId(req, res) {
    try{
      const id = req.params.id;
    
      const livro = await new LivrosModel().deletarLivroPeloId(id);

      return res.status(200).json({
        mensagem: "Livro deletado!",
      });
    } catch (erro) {
      return res.status(500).json({ 
        mensagem: "Erro ao deletar livro.",
      });
    }
  }
}

module.exports = {
  LivrosController,
};
