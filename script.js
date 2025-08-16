window.onload = function() {
  const textosSalvos = JSON.parse(localStorage.getItem("textos")) || [];
  textosSalvos.forEach(texto => {
    mostrarTexto(texto.titulo, texto.conteudo, texto.figurinha);
  });
};

function adicionarTexto() {
  const titulo = document.getElementById("titulo").value;
  const conteudo = document.getElementById("conteudo").value;
  const figurinhaInput = document.getElementById("figurinha");
  let figurinha = "";

  if (figurinhaInput.files[0]) {
    const reader = new FileReader();
    reader.onload = function(e) {
      figurinha = e.target.result;
      salvarEExibir(titulo, conteudo, figurinha);
    };
    reader.readAsDataURL(figurinhaInput.files[0]);
  } else {
    salvarEExibir(titulo, conteudo, figurinha);
  }
}

function salvarEExibir(titulo, conteudo, figurinha) {
  if (titulo.trim() === "" && conteudo.trim() === "" && figurinha === "") {
    alert("Escreva algo ou escolha uma figurinha!");
    return;
  }

  mostrarTexto(titulo, conteudo, figurinha);

  const textosSalvos = JSON.parse(localStorage.getItem("textos")) || [];
  textosSalvos.unshift({ titulo, conteudo, figurinha });
  localStorage.setItem("textos", JSON.stringify(textosSalvos));

  document.getElementById("titulo").value = "";
  document.getElementById("conteudo").value = "";
  document.getElementById("figurinha").value = "";
}

function mostrarTexto(titulo, conteudo, figurinha) {
  const lista = document.getElementById("lista-textos");

  const novoTexto = document.createElement("div");
  novoTexto.classList.add("texto");

  novoTexto.innerHTML = `<h2>${titulo}</h2><p>${conteudo}</p>` + 
    (figurinha ? `<img src="${figurinha}">` : "");

  lista.prepend(novoTexto);
}