function enviarComentario() {
    const nome = document.getElementById('nomeUsuario').value;
    const texto = document.getElementById('comentarioUsuario').value;

    // Validação para não aceitar campos em branco
    if (nome.trim() === "" || texto.trim() === "") {
        alert("Por favor, preencha o seu nome e o seu comentário antes de publicar!");
        return;
    }

    const mural = document.getElementById('muralComentarios');
    
    // Criando a caixinha do novo comentário
    const novoComentario = document.createElement('div');
    novoComentario.classList.add('comentario-item');

    // Montando o conteúdo com uma tag estilizada
    novoComentario.innerHTML = `<strong>🌱 ${nome} comentou:</strong> <p>${texto}</p>`;

    // Adiciona o comentário no final do mural
    mural.appendChild(novoComentario);

    // Limpa as caixas de texto de forma automática
    document.getElementById('nomeUsuario').value = "";
    document.getElementById('comentarioUsuario').value = "";
}