const iconError = `<i class="ph ph-warning-circle"></i>`;
const iconSuccess = `<i class="ph ph-check-circle"></i>`;

function login() {
  const email = ipt_email.value;
  const senha = ipt_senha.value;

  const camposValidos = validarCampos();

  if (!camposValidos) {
    return;
  }

  fetch("/usuarios/autenticar", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: email,
      senha: senha,
    }),
  })
    .then((resposta) => {
      if (resposta.ok) {
        resposta.json().then((json) => {
          sessionStorage.setItem("ID_USUARIO", json[0].id);
          sessionStorage.setItem("NOME_USUARIO", json[0].nome);
          sessionStorage.setItem("EMAIL_USUARIO", json[0].email);
          sessionStorage.setItem("ADM_USUARIO", json[0].administrador);
          sessionStorage.setItem("FK_EMPRESA", json[0].fk_empresa);
          sessionStorage.setItem("NOME_EMPRESA", json[0].nome_fantasia);

          const nome = String(json[0].nome).split(" ");
          alertMessage("success", `Bem vindo ${nome[0]}`);
        });
        
        setTimeout(() => {
          window.location = "../dashboard_new.html";
        }, 1000);
      } else {
        return resposta.json().then(json => {
          alertMessage("error", json.mensagem);
        })
      }
    })
    .catch((error) => {
      console.log(error);
      alertMessage("error", error);
    });

  return false;
}

function validarCampos() {
  const email = ipt_email.value;
  const senha = ipt_senha.value;

  iptErrorEmail.innerHTML = "";
  iptErrorSenha.innerHTML = "";

  let camposValidos = true;

  if (email === "") {
    iptErrorEmail.innerHTML = `${iconError} Este campo é obrigatório!`;
    camposValidos = false;
  }
  if (senha === "") {
    iptErrorSenha.innerHTML = `${iconError} Este campo é obrigatório!`;
    camposValidos = false;
  }
  return camposValidos;
}
