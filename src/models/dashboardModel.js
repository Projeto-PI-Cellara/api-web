const database = require("../database/config");

function buscarSlPorSetor(){
  const instrucaoSql = `
    CALL buscarSoilingLossPorSetor(1);
  `;
  return database.executar(instrucaoSql)
}

module.exports = {
  buscarSlPorSetor
}