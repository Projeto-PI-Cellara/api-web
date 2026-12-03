const database = require("../database/config");

function buscarSlPorSetor(setorId) {
  const instrucaoSql = `
    CALL buscarSoilingLossPorSetor(${setorId});
  `;
  return database.executar(instrucaoSql);
}

function buscarPotenciaDesperdicada(setorId) {
  const instrucaoSql = `
    SELECT tipo_sensor, irradiancia, potencia_placa
    FROM vw_captura_por_tipo
    WHERE setor_id = ${setorId}
    ORDER BY dthr_registro DESC
    LIMIT 2;
  `;
  return database.executar(instrucaoSql);
}

function buscarDiasLimpeza(setorId) {
  const instrucaoSql = `
    SELECT * FROM vw_sl_pos_limpeza
    WHERE setor_id = ${setorId};
  `
  return database.executar(instrucaoSql)
}

module.exports = {
  buscarSlPorSetor,
  buscarPotenciaDesperdicada,
  buscarDiasLimpeza
};