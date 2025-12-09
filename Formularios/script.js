const form = document.querySelector("form");
const nome = document.querySelector("#nome");
const email = document.querySelector("#email");
const assunto = document.querySelector("#assunto");
const mensagem = document.querySelector("#mensagem");
const errorMessages = document.querySelectorAll(".error-message");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    resetErrors();
    validateInputs();
    

});

function setError(input, errorMessage){
    const errorMessageElement = input.nextElementSibling;
    errorMessageElement.textContent = errorMessage;
    input.parentElement.classList.add("error");

}

function resetErrors(){
    errorMessages.forEach((msg) =>{
        msg.textContent = "";
    });
    nome.parentElement.classList.remove("error");
    email.parentElement.classList.remove("error");
    assunto.parentElement.classList.remove("error");
    mensagem.parentElement.classList.remove("error");
}

function validateInputs() {
    const nomeValue = nome.value.trim();
    const emailValue = nome.value.trim();
    const assuntoValue = nome.value.trim();
    const mensagemValue = nome.value.trim();

    if (nomeValue === "") {
        setError(nome, "Nome invalido");
        
    }

    if (emailValue === "") {
        setError(email, "E-mail  invalido");
        
    } else if (!isValidEmail(emailValue)) {
        setError(email, "E-mail inválido");
    }
    if (assuntoValue === "") {
        setError(assunto, "Assunto não pode ficar em Branco");
    }

    if (mensagemValue === "") {
        setError(mensagem, "Mensagem invalido");
        
    }
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
