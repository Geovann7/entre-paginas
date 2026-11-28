document.addEventListener("DOMContentLoaded", () => {
  const tituloLivro = localStorage.getItem("livroSelecionado");

  const livro = livros.find(l =>
    l.titulo.toLowerCase().trim() === tituloLivro?.toLowerCase().trim()
  );

  if (livro) {
    document.getElementById("livroTitulo").textContent = livro.titulo;
    document.getElementById("livroDescricao").textContent = livro.descricao;
    document.getElementById("livroAutor").textContent = livro.autor || "Autor desconhecido";
    document.getElementById("livroAno").textContent = livro.ano || "Ano não informado";
    document.getElementById("livroEditora").textContent = livro.editora || "Editora não informada";
    document.getElementById("livroCDD").textContent = livro.cdd || "N/A";
    document.getElementById("livroGenero").textContent = livro.genero ? `Gênero: ${livro.genero}` : "";
    document.getElementById("livroPaginas").textContent = livro.paginas ? `${livro.paginas} páginas` : "";
    document.getElementById("livroPreco").textContent = livro.preco;
    document.getElementById("livroImagem").src = livro.imagem;
  } else {
    document.querySelector(".container").innerHTML = `
      <div class="text-center mt-5">
        <h3 class="text-danger">Livro não encontrado!</h3>
        <button class="btn btn-secondary mt-3" onclick="window.history.back()">Voltar</button>
      </div>
    `;
  }
});

// Seleciona todos os botões "Ver Detalhes"
const botoesDetalhes = document.querySelectorAll('.ver-detalhes');

botoesDetalhes.forEach(botao => {
  botao.addEventListener('click', () => {
    // Pega o título do livro
    const titulo = botao.getAttribute('data-title');

    // Armazena no localStorage (para recuperar na próxima página)
    localStorage.setItem('livroSelecionado', titulo);

    // Redireciona para a página de detalhes
    window.location.href = 'detalhes.html';
  });
});









