const iconError = `<i class="ph ph-warning-circle"></i>`;
const iconSuccess = `<i class="ph ph-check-circle"></i>`;


function buscarCodigoAtivacao() {
  const codAtivacao = ipt_codigo_ativacao.value.trim().toUpperCase();
  return fetch("/codigosAtivacao/buscar")
    .then((res) => res.json())
    .then((dados) => {
      for (let i = 0; i < dados.length; i++) {
        if (dados[i].texto === codAtivacao) {
          const empresaId = dados[i].empresa_id;
          console.log(dados[i].empresa_id);
          return empresaId;
        }
      }
      return 0;
    })
    .catch((error) => {
      console.log(error);
    });
}

function cadastrar() {
  const nomeCompleto = ipt_nome.value;
  const email = ipt_email.value;
  const senha = ipt_senha.value;

  const camposValidos = validarCampos();
  const senhaValidada = validarSenha();
  const emailValidado = validarEmail();
  const nomeValidado = validarNomeCompleto();

  if (!camposValidos || !senhaValidada || !emailValidado || !nomeValidado) {
    return;
  }

  buscarCodigoAtivacao()
    .then((empresaId) => {
      if (empresaId === 0) {
        alertMessage("error", "Código de ativação inválido");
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
          fk_empresa: empresaId,
        }),
      }).then((resposta) => {
        console.log(resposta);

        if (resposta.ok) {
          alertMessage("success", "Cadastro realizado com sucesso!");
          setTimeout(() => {
            window.location = "../login.html";
          }, 1500);
        } else {
          return resposta.json().then((json) => {
            alertMessage("error", json.mensagem);
          });
        }
      });
    })
    .catch((error) => {
      console.log(error);
      alertMessage("error", error.mensagem);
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

  criterio1.innerHTML = `${iconError} A senha deve conter uma letra maiúscula`;
  criterio2.innerHTML = `${iconError} A senha deve conter uma letra minúscula`;
  criterio3.innerHTML = `${iconError} A senha deve conter um número`;
  criterio4.innerHTML = `${iconError} A senha deve conter um caractere especial`;
  criterio5.innerHTML = `${iconError} A senha deve conter no mínimo 6 caracteres`;

  criterio1.classList.remove("success");
  criterio2.classList.remove("success");
  criterio3.classList.remove("success");
  criterio4.classList.remove("success");
  criterio5.classList.remove("success");

  const maiusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const minusculas = "abcdefghijklmnopqrstuvwxyz";
  const numeros = "0123456789";
  const especiais = "!@#$%&*()-_=+.,;:?";

  let temMaiuscula = false;
  let temMinuscula = false;
  let temNumero = false;
  let temEspecial = false;

  for (let i = 0; i < senha.length; i++) {
    const caractere = senha[i];

    if (maiusculas.includes(caractere)) {
      criterio1.innerHTML = `${iconSuccess} A senha deve conter uma letra maiúscula`;
      criterio1.classList.add("success");
      temMaiuscula = true;
    }
    if (minusculas.includes(caractere)) {
      criterio2.innerHTML = `${iconSuccess} A senha deve conter uma letra minúscula`;
      criterio2.classList.add("success");
      temMinuscula = true;
    }
    if (numeros.includes(caractere)) {
      criterio3.innerHTML = `${iconSuccess} A senha deve conter um número`;
      criterio3.classList.add("success");
      temNumero = true;
    }
    if (especiais.includes(caractere)) {
      criterio4.innerHTML = `${iconSuccess} A senha deve conter um caractere especial`;
      criterio4.classList.add("success");
      temEspecial = true;
    }
  }

  const temTamanho = senha.length >= 6;

  if (senha.length >= 6) {
    criterio5.innerHTML = `${iconError} A senha deve conter no mínimo 6 caracteres`;
    criterio5.classList.add("success");
    temMaiuscula = true;
  }

  const senhasIguais = senha === confirmacaoSenha;

  if (senha !== confirmacaoSenha) {
    iptErrorConfirmSenha.innerHTML = `${iconError} As senhas precisam ser iguais`;
  }

  return (
    temMaiuscula &&
    temMinuscula &&
    temNumero &&
    temEspecial &&
    temTamanho &&
    senhasIguais
  );
}

function validarEmail() {
  const email = ipt_email.value;
  iptErrorEmail.innerHTML = "";

  const posArroba = email.indexOf("@");
  const posPonto = email.lastIndexOf(".");

  let emailValido = true;

  if (
    posArroba < 1 ||
    posPonto < posArroba + 2 ||
    posPonto == email.length - 1
  ) {
    iptErrorEmail.innerHTML = `${iconError} E-mail inválido`;
    emailValido = false;
  }

  return emailValido;
}

function validarNomeCompleto() {
  const nome = ipt_nome.value;

  const primeiroEspaco = nome.indexOf(" ");
  const ultimoEspaco = nome.lastIndexOf(" ");

  iptErrorNome.innerHTML = "";

  const numeros = "0123456789";
  let temNumero = false;
  let nomeValido = true;

  for (let i = 0; i < nome.length; i++) {
    if (numeros.includes(nome[i])) {
      temNumero = true;
    }
  }

  if (nome.length < 3) {
    iptErrorNome.innerHTML = `${iconError} Seu nome precisa ter no mínimo 3 caracteres`;
    nomeValido = false;
  }
  if (primeiroEspaco < 2 || nome.length - ultimoEspaco - 1 < 2) {
    iptErrorNome.innerHTML = `${iconError} Insira seu nome completo`;
    nomeValido = false;
  }
  if (temNumero) {
    iptErrorNome.innerHTML = `${iconError} Seu nome só pode conter letras`;
    nomeValido = false;
  }

  return nomeValido;
}
