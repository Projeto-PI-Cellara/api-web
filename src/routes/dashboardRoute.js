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


module.exports = router;
