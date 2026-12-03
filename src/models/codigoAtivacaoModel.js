const database = require("../database/config");

function registrar(valor, duracao, fkEmpresa, fkCriador) {
  const instrucaoSql = `
        INSERT INTO codigo_ativacao (valor, duracao, fk_empresa, fk_criador) VALUES
        ('${valor}', '${duracao}', ${fkEmpresa}, ${fkCriador});
        `;

  return database.executar(instrucaoSql);
}

function expirar(id) {
  const instrucaoSql = `
    DELETE FROM codigo_ativacao
    WHERE id = ${id} AND ativo = true;
    `;

  return database.executar(instrucaoSql);
}

function buscar() {
  const instrucaoSql = `
    SELECT 
		ca.id AS cod_id, 
		ca.texto, 
		e.id AS empresa_id
    FROM codigo_ativacao ca
		JOIN usuario u ON u.id = ca.fk_admin
		JOIN empresa e ON e.id = u.fk_empresa
    WHERE ca.ativo = true AND u.administrador = true;
  `;

  return database.executar(instrucaoSql);
}

function usar(id) {
  const instrucaoSql = `
    UPDATE codigo_ativacao SET ativo = false
    WHERE id = ${id};
    `;

  return database.executar(instrucaoSql);
}

module.exports = {
  registrar,
  expirar,
  buscar,
  usar,
};
