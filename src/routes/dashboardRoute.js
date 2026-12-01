const express = require("express");
const router = express.Router();

const dashboardController = require("../controllers/dashboardController");

router.get("/kpi-bloqueamento", (req, res) => {
  dashboardController.buscarSlPorSetor(req, res);
});

module.exports = router;
