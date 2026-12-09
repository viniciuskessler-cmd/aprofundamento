
// Seleciona o botão pelo ID definido no HTML
const botaoTema = document.getElementById('botao-tema');

// Adiciona um ouvinte de evento de clique no botão
botaoTema.addEventListener('click', function () {
    // Alterna a classe 'tema-claro' na tag <body>
    document.body.classList.toggle('tema-claro');
});
