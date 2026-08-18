const formContato = document.getElementById('formContato');

formContato.addEventListener('submit', function(event){

    event.preventDefault();

    const nome = document.getElementById('nomeContato').value;
    const email = document.getElementById('emailContato').value;
    const mensagem = document.getElementById('mensagemContato').value;

    const mensagemErro = document.getElementById('mensagemErroContato');

    const padraoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(nome === "" || email === "" || mensagem === "")
    {
        alert("Preencha todos os campos do Contado, por favor.");
        return;
    }

    if (!padraoEmail.test(email)) {
        mensagemErro.textContent = 'Por favor, insira um e-mail válido!';
        return;
    }

    alert('Formulário preenchido corretamente!');
    formContato.reset();
});

// Configurações para mostrar o menu dinâmico em telas menores
const botaoMenu = document.getElementById('botao-menu');
const linksMenu = document.getElementById('links-menu');

botaoMenu.addEventListener('click', function() {

    linksMenu.classList.toggle('ativo');

});

// Esconde o menu dinâmico após o click do usuário
const links = linksMenu.querySelectorAll('a');

links.forEach(function(link) {

    link.addEventListener('click', function() {
        linksMenu.classList.remove('ativo');
    });

});