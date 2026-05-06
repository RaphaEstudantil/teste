// Selecionando os elementos do DOM
const form = document.getElementById('form-contato');
const nome = document.getElementById('nome');
const email = document.getElementById('email');

form.addEventListener('submit', (e) => {
    e.preventDefault(); 
    checkInputs();
});

function checkInputs() {
    const nomeValue = nome.value.trim();
    const emailValue = email.value.trim();

    let formIsValid = true;


    if (nomeValue === '') {
        setErrorFor(nome, 'O nome completo é obrigatório.');
        formIsValid = false;
    } else if (nomeValue.split(' ').length < 2) {
        setErrorFor(nome, 'Por favor, insira nome e sobrenome.');
        formIsValid = false;
    } else {
        setSuccessFor(nome);
    }


    if (emailValue === '') {
        setErrorFor(email, 'O e-mail é obrigatório.');
        formIsValid = false;
    } else if (!isEmailValid(emailValue)) {
        setErrorFor(email, 'Por favor, insira um e-mail válido.');
        formIsValid = false;
    } else {
        setSuccessFor(email);
    }


    if (formIsValid) {
        alert('Formulário enviado com sucesso!');
        form.reset(); // Limpa os campos
        nome.parentElement.classList.remove('sucesso');
        email.parentElement.classList.remove('sucesso');
    }
}

function setErrorFor(input, message) {
    const formControl = input.parentElement;
    const small = formControl.querySelector('small');
    
    small.innerText = message;
    formControl.classList.remove('sucesso');
    formControl.classList.add('erro');
}


function setSuccessFor(input) {
    const formControl = input.parentElement;
    formControl.classList.remove('erro');
    formControl.classList.add('sucesso');
}

function isEmailValid(email) {
    const regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    return regex.test(email);
}