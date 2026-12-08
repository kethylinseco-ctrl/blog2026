
// SISTEMA DE CURTIDAS

let curtidas = 250;
let curtiu = false;

const botaoCurtir = document.getElementById("curtir");
const contador = document.getElementById("contador");

botaoCurtir.addEventListener("click", function() {

    if (curtiu === false) {
        curtidas++;
        curtiu = true;

        botaoCurtir.innerHTML = "❤️ Curtido";
    } else {
        curtidas--;
        curtiu = false;

        botaoCurtir.innerHTML = "🤍 Curtir";
    }

    contador.innerHTML = curtidas + " curtidas";

});


// SISTEMA DE COMENTÁRIOS

const botaoEnviar = document.getElementById("enviar");
const campoNome = document.getElementById("nome");
const campoComentario = document.getElementById("comentario");
const listaComentarios = document.getElementById("lista-comentarios");

botaoEnviar.addEventListener("click", function() {

    const nome = campoNome.value.trim();
    const comentario = campoComentario.value.trim();

    if (nome === "" || comentario === "") {
        alert("Preencha seu nome e seu comentário!");
        return;
    }

    // Remove a mensagem inicial
    const mensagemInicial = document.querySelector(".sem-comentarios");

    if (mensagemInicial) {
        mensagemInicial.remove();
    }

    // Cria um novo comentário
    const novoComentario = document.createElement("div");

    novoComentario.classList.add("comentario");

    const nomeUsuario = document.createElement("strong");
    nomeUsuario.textContent = "👤 " + nome;

    const textoComentario = document.createElement("p");
    textoComentario.textContent = comentario;

    novoComentario.appendChild(nomeUsuario);
    novoComentario.appendChild(textoComentario);

    listaComentarios.appendChild(novoComentario);

    // Limpa os campos
    campoNome.value = "";
    campoComentario.value = "";

});