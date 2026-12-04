const express = require("express");
const router = express.Router();

const dashboardController = require("../controllers/dashboardController");

router.get("/kpi-bloqueamento/:setorId", (req, res) => {
  dashboardController.buscarSlPorSetor(req, res);
});

router.get("/kpi-potencia/:setorId", (req, res) => {
  dashboardController.buscarPotenciaDesperdicada(req, res)
}) 

router.get("/kpi-dias-limpeza/:setorId", (req, res) => {
  dashboardController.buscarDiasLimpeza(req, res)
}) 

router.get("/listaSlPorSetor/:setorId", (req, res) => {
  dashboardController.listarSlPorSetor(req, res);
});


router.get("/listaUltimosSl", (req, res) => {
  dashboardController.listarUltimosSl(req, res);
});


router.get("/listaAlertas", (req, res) => {
  dashboardController.listarAlertas(req, res);
});

router.put("/registrarAlerta/:setorId", (req, res) => {
  dashboardController.registrarAlerta(req, res);
});

module.exports = router;
