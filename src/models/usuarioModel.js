const database = require('../database/config');

function cadastrarUsuario(nome, email, senha, admin, fk_empresa) {
    const instrucaoSql = `
        INSERT INTO usuario (nome, email, senha, administrador, fk_empresa) VALUES
        ('${nome}', '${email}', SHA2('${senha}', 256), '${admin}', '${fk_empresa}');
    `
    return database.executar(instrucaoSql);

}

function autenticarUsuario(email, senha){
    const instrucaoSql = `
        SELECT id, nome, email, administrador, fk_empresa 
        from usuario where email = '${email}' and senha = SHA2('${senha}', 256);
    `
    return database.executar(instrucaoSql);

}

module.exports ={
    cadastrarUsuario,
    autenticarUsuario
}
