const database = require("../database/config");

function buscarSlPorSetor(setorId) {
  const instrucaoSql = `
    CALL buscar_sl_por_setor(${setorId});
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

function listarSlPorSetor(setorId) {
  const instrucaoSql = `
    CALL listar_sl_por_setor(${setorId});
  `;
  return database.executar(instrucaoSql)
}


function listarUltimosSl() {
  const instrucaoSql = `
    SELECT * FROM vw_ultimos_sl;
  `;
  return database.executar(instrucaoSql)
}

function listarAlertas() {
  const instrucaoSql = `  
    SELECT * FROM vw_registro_alertas;
  `;
  return database.executar(instrucaoSql);
}

function registrarAlerta(setorId, tipoAlertaId) {
  const instrucaoSql = `
    UPDATE soiling_loss
    SET fk_tipo_alerta = ${tipoAlertaId}
    WHERE fk_setor = ${setorId};
  `;
  return database.executar(instrucaoSql);
}


module.exports = {
  buscarSlPorSetor,
  buscarPotenciaDesperdicada,
  buscarDiasLimpeza,
  listarSlPorSetor,
  listarUltimosSl,
  listarAlertas,
  registrarAlerta
};