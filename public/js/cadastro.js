let listaEmpresasCadastradas = [];

const iconError = `<i class="ph ph-warning-circle"></i>`;
const iconSuccess = `<i class="ph ph-check-circle"></i>`;

function cadastrar() {
  const nomeCompleto = ipt_nome.value;
  const email = ipt_email.value;
  const senha = ipt_senha.value;
  const codAtivacao = ipt_codigo_ativacao.value;

  const camposValidos = validarCampos();
  const senhaValidada = validarSenha();
  const emailValidado = validarEmail();
  const nomeValidado = validarNomeCompleto();


  if (!camposValidos || !senhaValidada || !emailValidado || !nomeValidado) {
    return;
  }

  fetch("/usuarios/cadastrar", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        nome: nomeCompleto,
        email: email,
        senha: senha,
        admin: 0,
        fk_empresa: 1,
      }),
    })
    .then((resposta) => {
      console.log(resposta);

      if (resposta.ok) {
        alert(
          "Cadastro realizado com sucesso! Redirecionando para tela de Login...",
        );
        setTimeout(() => {
          window.location = '../login.html'
        }, 1000);
      } else {
        throw "Houve um erro ao tentar realizar o cadastro!";
      }
    })
    .catch((resposta) => {
      console.log(`${resposta}`);
    });
}

function validarCampos() {
  const nomeCompleto = ipt_nome.value;
  const email = ipt_email.value;
  const senha = ipt_senha.value;
  const confirmacaoSenha = ipt_confirmacao_senha.value;
  const codAtivacao = ipt_codigo_ativacao.value;

  iptErrorNome.innerHTML = "";
  iptErrorEmail.innerHTML = "";
  iptErrorSenha.innerHTML = "";
  iptErrorConfirmSenha.innerHTML = "";
  iptErrorCodigo.innerHTML = "";

  let camposValidos = true;

  if (nomeCompleto === "") {
    iptErrorNome.innerHTML = `${iconError} Este campo é obrigatório!`;
    camposValidos = false;
  }
  if (email === "") {
    iptErrorEmail.innerHTML = `${iconError} Este campo é obrigatório!`;
    camposValidos = false;
  }
  if (senha === "") {
    iptErrorSenha.innerHTML = `${iconError} Este campo é obrigatório!`;
    camposValidos = false;
  }
  if (confirmacaoSenha === "") {
    iptErrorConfirmSenha.innerHTML = `${iconError} Este campo é obrigatório!`;
    camposValidos = false;
  }
  if (codAtivacao === "") {
    iptErrorCodigo.innerHTML = `${iconError} Este campo é obrigatório!`;
    camposValidos = false;
  }

  return camposValidos;
}

function validarSenha() {
  const senha = ipt_senha.value;
  const confirmacaoSenha = ipt_confirmacao_senha.value;
  criterio_senha.style.display = "flex";

  iptErrorSenha.innerHTML = "";
  iptErrorConfirmSenha.innerHTML = "";

  const maiuscula = /[A-Z]/;
  const minuscula = /[a-z]/;
  const numero = /\d/;
  const especial = /[^\p{L}\p{N}\s]/u;

  criterio1.innerHTML = `${iconError} A senha deve conter uma letra maiúscula`;
  criterio2.innerHTML = `${iconError} A senha deve conter uma letra minúscula`;
  criterio3.innerHTML = `${iconError} A senha deve conter um número`;
  criterio4.innerHTML = `${iconError} A senha deve conter um caractere especial`;

  criterio1.classList.remove("success");
  criterio2.classList.remove("success");
  criterio3.classList.remove("success");
  criterio4.classList.remove("success");

  let criteriosAtendidos = 0;

  if (maiuscula.test(senha)) {
    criterio1.innerHTML = `${iconSuccess} A senha deve conter uma letra maiúscula`;
    criterio1.classList.add("success");
    criteriosAtendidos++;
  }
  if (minuscula.test(senha)) {
    criterio2.innerHTML = `${iconSuccess} A senha deve conter uma letra minúscula`;
    criterio2.classList.add("success");
    criteriosAtendidos++;
  }
  if (numero.test(senha)) {
    criterio3.innerHTML = `${iconSuccess} A senha deve conter um número`;
    criterio3.classList.add("success");
    criteriosAtendidos++;
  }
  if (especial.test(senha)) {
    criterio4.innerHTML = `${iconSuccess} A senha deve conter um caractere especial`;
    criterio4.classList.add("success");
    criteriosAtendidos++;
  }
  if (senha !== confirmacaoSenha) {
    iptErrorConfirmSenha.innerHTML = `${iconError} As senhas precisam ser iguais`;
  }

  return criteriosAtendidos === 4;
}

function validarEmail() {
  const email = ipt_email.value;

  const regex = /^[^\s]+@[^\s]+\.[^\s]+$/;
  const emailValido = regex.test(email);

  iptErrorEmail.innerHTML = "";

  if (!emailValido) {
    iptErrorEmail.innerHTML = `${iconError} E-mail inválido`;
  }

  return emailValido;
}

function validarNomeCompleto() {
  const nome = ipt_nome.value;

  const regex = /^[a-zA-ZÀ-ÿ ]+$/;
  const nomeValido = regex.test(nome);

  iptErrorNome.innerHTML = "";

  if (nome.length < 3) {
    iptErrorNome.innerHTML = `${iconError} Seu nome precisa ter no mínimo 3 caracteres`;
  }

  if (!nomeValido) {
    iptErrorNome.innerHTML = `${iconError} Seu nome só pode conter letras`;
  }

  return nomeValido;
}