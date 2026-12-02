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
          const usuario = json[0];
          let setores = [];

          for (let i = 0; i < json.length; i++) {
            setores.push({
              id: json[i].setores_ids,
              nome: json[i].setores_nomes
            });
          }
          console.log(setores);

          sessionStorage.setItem("ID_USUARIO", usuario.usuario_id);
          sessionStorage.setItem("NOME_USUARIO", usuario.nome);
          sessionStorage.setItem("EMAIL_USUARIO", usuario.email);
          sessionStorage.setItem("ADM_USUARIO", usuario.administrador);
          sessionStorage.setItem("FK_EMPRESA", usuario.fk_empresa);
          sessionStorage.setItem("NOME_EMPRESA", usuario.nome_fantasia);
          sessionStorage.setItem("SETORES", JSON.stringify(setores));

          const nome = String(usuario.nome).split(" ");
          alertMessage("success", `Bem vindo ${nome[0]}`);
        });

        setTimeout(() => {
          window.location = "../dashboard_new.html";
        }, 1000);
      } else {
        return resposta.json().then((json) => {
          alertMessage("error", json.mensagem);
        });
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
