const database = require("../database/config");

function cadastrarUsuario(nome, email, senha, admin, fk_empresa) {
  const instrucaoSql = `
        INSERT INTO usuario (nome, email, senha, administrador, fk_empresa) VALUES
        ('${nome}', '${email}', SHA2('${senha}', 256), '${admin}', '${fk_empresa}');
    `;
  return database.executar(instrucaoSql);
}

function autenticarUsuario(email, senha) {
  const instrucaoSql = `
      SELECT u.id AS usuario_id, u.nome, u.email, u.administrador, 
        u.fk_empresa, e.nome_fantasia, s.id AS setores_ids, s.nome AS setores_nomes 
      FROM usuario u JOIN empresa e 
        ON u.fk_empresa = e.id
      JOIN setor s
		    ON s.fk_empresa = e.id
      WHERE email = '${email}' AND senha = SHA2('${senha}', 256);
    `;

  return database.executar(instrucaoSql);
}

module.exports = {
  cadastrarUsuario,
  autenticarUsuario,
};
