function validarSessao() {
  const email = sessionStorage.EMAIL_USUARIO;
  const nome = sessionStorage.NOME_USUARIO;
  const empresa = sessionStorage.NOME_EMPRESA;

  const nomeUsuario = document.getElementById("nome_usuario");
  const nomeEmpresa = document.getElementById("nome_empresa");

  if (email != undefined && nome != undefined) {
    const primeiroNome = String(nome).split(" ");
    nomeUsuario.textContent = primeiroNome[0];
    nomeEmpresa.textContent = empresa;
  } else {
    window.location = "login.html";
  }
}

function logoutSession() {
  sessionStorage.clear();
  window.location = "login.html";
}

setTimeout(() => {
  validarSessao()
})