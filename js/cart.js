const cartBtn = document.getElementById("cart-btn");
const cartModal = document.getElementById("cart-modal");
const closeCart = document.getElementById("fechar-carrinho");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");
const finalizarCompra = document.getElementById("finalizar-compra");

let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

// Atualiza o carrinho na tela
function atualizarCarrinho() {
  cartItems.innerHTML = "";
  let total = 0;

  carrinho.forEach((item, index) => {
    total += item.preco * item.qtd;
    const li = document.createElement("li");
    li.classList.add("cart-item");
    li.innerHTML = `
      <img src="${item.imagem}" alt="${item.titulo}" style="width:50px; height:70px; object-fit:cover; border-radius:5px;">
      <div class="info">
        <strong>${item.titulo}</strong><br>
        <span>R$ ${item.preco.toFixed(2)}</span>
      </div>
      <div class="actions">
        <button onclick="alterarQtd(${index}, -1)">−</button>
        <span>${item.qtd}</span>
        <button onclick="alterarQtd(${index}, 1)">+</button>
        <button onclick="removerItem(${index})" class="text-danger ms-2"><i class="bi bi-trash"></i></button>
      </div>
    `;
    cartItems.appendChild(li);
  });

  cartTotal.textContent = `R$ ${total.toFixed(2)}`;
  const totalItens = carrinho.reduce((sum, item) => sum + item.qtd, 0);
  cartCount.textContent = totalItens;
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
}

function alterarQtd(index, valor) {
  carrinho[index].qtd += valor;
  if (carrinho[index].qtd <= 0) carrinho.splice(index, 1);
  atualizarCarrinho();
}

function removerItem(index) {
  carrinho.splice(index, 1);
  atualizarCarrinho();
}

// Função única e funcional
function adicionarAoCarrinho(livro) {
  const itemExistente = carrinho.find(item => item.titulo === livro.titulo);
  if (itemExistente) {
    itemExistente.qtd++;
  } else {
    carrinho.push({ ...livro, qtd: 1 });
  }
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
  atualizarCarrinho();
  alert(`"${livro.titulo}" foi adicionado ao carrinho!`);
}

// --- Eventos do carrinho ---
cartBtn.addEventListener("click", () => {
  cartModal.style.display = "block";
  atualizarCarrinho();
});

closeCart.addEventListener("click", () => {
  cartModal.style.display = "none";
});

finalizarCompra.addEventListener("click", () => {
  alert("Compra finalizada com sucesso!");
  carrinho = [];
  atualizarCarrinho();
  cartModal.style.display = "none";
});

document.addEventListener("DOMContentLoaded", atualizarCarrinho);

// --- Página de detalhes ---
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

  //  Clique no botão de adicionar ao carrinho
  const btnAdd = document.getElementById('btnAddCarrinho');
  if (btnAdd) {
    btnAdd.addEventListener('click', () => {
      const livroSelecionado = {
        titulo: document.getElementById('livroTitulo').textContent,
        preco: parseFloat(document.getElementById('livroPreco').textContent.replace('R$', '').replace(',', '.')),
        imagem: document.getElementById('livroImagem').src
      };
      adicionarAoCarrinho(livroSelecionado);
    });
  }
});

// --- Página inicial (botões "Ver detalhes") ---
const botoesDetalhes = document.querySelectorAll('.ver-detalhes');
botoesDetalhes.forEach(botao => {
  botao.addEventListener('click', () => {
    const titulo = botao.getAttribute('data-title');
    localStorage.setItem('livroSelecionado', titulo);
    window.location.href = 'detalhes.html';
  });
});
