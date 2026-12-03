const dashboardModel = require("../models/dashboardModel");

function buscarSlPorSetor(req, res) {
  const setorId = Number(req.params.setorId);
  
  if (setorId === undefined) {
    res.status(400).json({ mensagem: "setorId inválido"});
  } else {
    dashboardModel
    .buscarSlPorSetor(setorId)
    .then((resultado) => {
      res.status(200).json(resultado);
    })
    .catch((error) => {
      console.log(error);
      res.status(500);
    });
  }
}

function buscarPotenciaDesperdicada(req, res) {
  const setorId = Number(req.params.setorId);
  
  if (setorId === undefined) {
    res.status(400).json({ mensagem: "setorId inválido"});
  } else {
    dashboardModel
    .buscarPotenciaDesperdicada(setorId)
    .then((resultado) => {
      res.status(200).json(resultado);
    })
    .catch((error) => {
      console.log(error);
      res.status(500);
    });
  }
}

function buscarDiasLimpeza(req, res) {
  const setorId = Number(req.params.setorId)

  if (setorId === undefined) {
    res.status(400).json({ mensagem: "setorId inválido"});
  } else {
    dashboardModel
    .buscarDiasLimpeza(setorId)
    .then((resultado) => {
      res.status(200).json(resultado);
    })
    .catch((error) => {
      console.log(error);
      res.status(500);
    });
  }
}

module.exports = {
  buscarSlPorSetor,
  buscarPotenciaDesperdicada,
  buscarDiasLimpeza
};
