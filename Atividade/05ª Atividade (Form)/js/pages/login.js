const container = document.querySelector(".container");
const registerBtn = document.querySelector(".register__btn");
const loginBtn = document.querySelector(".login__btn");
const nome = document.getElementById("nome");
const email = document.getElementById("email");
const senha = document.getElementById("senha");
const confirma = document.getElementById("confirmPassword");
const idade = document.getElementById("idade");
const cpf = document.getElementById("cpf");
const form = document.getElementById("form");

registerBtn.addEventListener("click", () => {
  container.classList.add("active");
});

loginBtn.addEventListener("click", () => {
  container.classList.remove("active");
});

nome.addEventListener("input", (event) => {
  event.target.value = event.target.value.replace(/[^A-Za-zÀ-ÿ\s]/g, "");
});



idade.addEventListener("input", (event) => {
  let idade = event.target.value.replace(/\D/g, "")
  console.log(idade)
  event.target.value = idade
})

cpf.addEventListener("input", (event) => {
  let cpf = event.target.value;

  cpf = cpf.replace(/\D/g, "");
  cpf = cpf.substring(0, 11);

  cpf = cpf.replace(/(\d{3})(\d)/, "$1.$2");
  cpf = cpf.replace(/(\d{3})(\d)/, "$1.$2");
  cpf = cpf.replace(/(\d{3})(\d)/, "$1-$2");

  event.target.value = cpf;
});

const msgError = document.getElementsByClassName("msgError")[0];
const createDisplayMsgError = (mensagem) => {
  msgError.textContent = mensagem;

  setTimeout(() => {
    msgError.textContent = "";
  }, 5000);
};

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!verificarNome()) {
    createDisplayMsgError("nome invalido");
    return;
  }

  if (!verificarIdade()) {
    createDisplayMsgError("Voce é de menor!");
    return;
  }

  let senhas = verificarSenha(senha.value);
  if (senhas) {
    createDisplayMsgError(senhas);
    return;
  }

  if (!checarSenha()) {
    createDisplayMsgError("As senhas são diferentes");
    return;
  }

let confirmarEmail = verificarEmail(email.value)
  if(confirmarEmail){
    createDisplayMsgError(confirmarEmail)
  return;
}


});

function verificarNome() {
  if (nome.value.length < 3) {
    return false;
  }
  return true;
}

function verificarIdade() {
  if (idade.value >= 18) {
    return true;
  } else {
    return false;
  }
}

function verificarSenha(senha) {
  if (!/[a-z]/.test(senha)) {
    return `Tem que conter pelo menos 1 digito`;
  }

  if (!/[a-z]/.test(senha)) {
    return `Tem que conter pelo menos 1 digito`;
  }

  if (!/\d/.test(senha)) {
    return `Tem que conter pelo menos 1 digito`;
  }

  if (!/[$*&@#]/.test(senha)) {
    return `Tem que conter pelo menos 1 caractere especial`;
  }

  if (senha.length < 10) return `Tem que ter pelo menos 10 digitos`;

  return null;
}

function checarSenha() {
  return senha.value === confirma.value ? true : false;
}

function verificarEmail(email){
if(!/^[^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
  return `O email não atinge as normas padrões`
}
}