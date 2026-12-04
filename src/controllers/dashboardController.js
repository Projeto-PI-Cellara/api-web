const dashboardModel = require("../models/dashboardModel");

function buscarSlPorSetor(req, res) {
  const setorId = req.params.setorId;

  if (setorId === undefined) {
    res.status(400).json({ mensagem: "setorId inválido" });
  } else {
    dashboardModel
      .buscarSlPorSetor(setorId)
      .then((resultado) => {
        res.status(200).json(resultado);
      })
      .catch((error) => {
        console.log(error);
        res.status(500).json();
      });
  }
}

function buscarPotenciaDesperdicada(req, res) {
  const setorId = req.params.setorId;

  if (setorId === undefined) {
    res.status(400).json({ mensagem: "setorId inválido" });
  } else {
    dashboardModel
      .buscarPotenciaDesperdicada(setorId)
      .then((resultado) => {
        res.status(200).json(resultado);
      })
      .catch((error) => {
        console.log(error);
        res.status(500).json();
      });
  }
}

function buscarDiasLimpeza(req, res) {
  const setorId = req.params.setorId;

  if (setorId === undefined) {
    res.status(400).json({ mensagem: "setorId inválido" });
  } else {
    dashboardModel
      .buscarDiasLimpeza(setorId)
      .then((resultado) => {
        res.status(200).json(resultado);
      })
      .catch((error) => {
        console.log(error);
        res.status(500).json();
      });
  }
}

function listarSlPorSetor(req, res) {
  const setorId = req.params.setorId;

  dashboardModel
    .listarSlPorSetor(setorId)
    .then((resultado) => {
      res.status(200).json(resultado);
    })
    .catch((error) => {
      console.log(error);
      res.status(500);
    });
}

function listarUltimosSl(req, res) {
  dashboardModel
    .listarUltimosSl()
    .then((resultado) => {
      res.status(200).json(resultado);
    })
    .catch((error) => {
      console.log(error);
      res.status(500);
    });
}

function listarAlertas(req, res) {
  dashboardModel
    .listarAlertas()
    .then((resultado) => {
      res.status(200).json(resultado);
    })
    .catch((error) => {
      console.log(error);
      res.status(500);
    });
}

function registrarAlerta(req, res) {
  const setorId = req.params.setorId
  const tipoAlertaId = req.body.tipoAlertaId
  dashboardModel
    .registrarAlerta(setorId, tipoAlertaId)
    .then((resultado) => {
      res.status(200).json(resultado);
    })
    .catch((error) => {
      console.log(error);
      res.status(500);
    });
}

module.exports = {
  buscarSlPorSetor,
  buscarPotenciaDesperdicada,
  buscarDiasLimpeza,
  listarAlertas,
  listarUltimosSl,
  listarSlPorSetor,
  registrarAlerta
};
