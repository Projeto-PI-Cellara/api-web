const usuarioModel = require("../models/usuarioModel");

function autenticar(req, res) {
  const email = req.body.email;
  const senha = req.body.senha;

  if (email == undefined) {
    res.status(400).json({ mensagem: "Seu email está undefined!" });
  } else if (senha == undefined) {
    res.status(400).json({ mensagem: "Sua senha está indefinida!" });
  } else {
    usuarioModel
      .autenticarUsuario(email, senha)
      .then((resultadoAutenticar) => {
        if (resultadoAutenticar.length == 1) {
          console.log(resultadoAutenticar);
          res.status(200).json(resultadoAutenticar);
        }
        if (resultadoAutenticar.length == 0) {
          res.status(400).json({ mensagem: "Email e/ou senha inválido(s)" });
        }
      })
      .catch((error) => {
        console.log(error);
        res.status(500).json(error.sqlMessage);
      });
  }
}

function cadastrar(req, res) {
  const nome = req.body.nome;
  const email = req.body.email;
  const senha = req.body.senha;
  const fkEmpresa = req.body.fk_empresa;
  const admin = req.body.admin;

  if (nome === undefined) {
    res.status(400).json({ mensagem: "Seu nome está undefined!" });
  } else if (email === undefined) {
    res.status(400).json({ mensagem: "Seu email está undefined!" });
  } else if (senha === undefined) {
    res.status(400).json({ mensagem: "Sua senha está undefined!" });
  } else if (admin === undefined) {
    res.status(400).json({ mensagem: "Seu cargo está undefined!" });
  } else if (fkEmpresa === undefined) {
    res
      .status(400)
      .json({ mensagem: "Sua empresa a vincular está undefined!" });
  } else {
    usuarioModel
      .cadastrarUsuario(nome, email, senha, admin, fkEmpresa)
      .then((resultado) => {
        res.json({ mensagem: "Cadastro realizado com sucesso!" });
      })
      .catch((error) => {
        console.log(error);
        res.status(500).json({ mensagem: "Erro ao tentar se cadastrar." });
      });
  }
}

module.exports = {
  autenticar,
  cadastrar,
};
