// CRUD de avaliações por livro individual
// Salva no localStorage separado por livro

// Função para gerar ID único baseado no título
function gerarIdLivro(titulo) {
    return titulo.toLowerCase()
        .replace(/[^a-z0-9]/g, '_')
        .replace(/_+/g, '_')
        .replace(/^_|_$/g, '');
}

// Obter dados do livro da URL ou localStorage
function obterDadosLivro() {
    const urlParams = new URLSearchParams(window.location.search);
    let livroData = null;
    
    // Tentar obter da URL primeiro
    const titulo = urlParams.get('titulo');
    const autor = urlParams.get('autor');
    
    if (titulo) {
        livroData = {
            titulo: decodeURIComponent(titulo),
            autor: autor ? decodeURIComponent(autor) : 'Autor não informado',
            ano: urlParams.get('ano') || 'Ano não informado',
            editora: urlParams.get('editora') || 'Editora não informada',
            imagem: urlParams.get('imagem') || '../img/livro_padrao.jpg'
        };
    } else {
        // Tentar obter do localStorage (título simples)
        const livroTitulo = localStorage.getItem('livroSelecionado');
        if (livroTitulo) {
            livroData = {
                titulo: livroTitulo,
                autor: 'Autor não informado',
                ano: 'Ano não informado', 
                editora: 'Editora não informada',
                imagem: '../img/livro_padrao.jpg'
            };
        }
    }
    
    // Fallback para exemplo
    if (!livroData) {
        livroData = {
            titulo: 'Livro Exemplo',
            autor: 'Autor Exemplo',
            ano: '2024',
            editora: 'Editora Exemplo',
            imagem: '../img/livro_padrao.jpg'
        };
    }
    
    // Atualizar interface
    atualizarInterfaceLivro(livroData);
    
    // Gerar ID único para este livro baseado no título
    const livroId = gerarIdLivro(livroData.titulo);
    
    return { id: livroId, dados: livroData };
}

// Função para atualizar a interface com dados do livro
function atualizarInterfaceLivro(livro) {
    // Título
    const tituloElement = document.getElementById('titulo-livro');
    if (tituloElement) {
        tituloElement.textContent = `Avaliando: ${livro.titulo}`;
    }
    
    // Título da página
    document.title = `Avaliações - ${livro.titulo} - Entre Páginas`;
}

let LIVRO_INFO = null;
let LIVRO_ID = null;
let LIVRO_DADOS = null;
let STORAGE_KEY = null;
let currentRating = 0;
let editingId = null;

// Funções auxiliares
function $(id) { 
    return document.getElementById(id); 
}

function save(reviews) {
    if (!STORAGE_KEY) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
}

function load() {
    if (!STORAGE_KEY) return [];
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    return data;
}

// Função para carregar avaliações do banco de dados
async function loadFromDatabase() {
    if (!LIVRO_ID) return [];
    
    try {
        const resposta = await fetch(`../php/salvar_avaliacao.php?livro_id=${encodeURIComponent(LIVRO_ID)}`);
        const resultado = await resposta.json();
        
        if (resultado.success && resultado.avaliacoes) {
            // Sincronizar com localStorage
            save(resultado.avaliacoes);
            return resultado.avaliacoes;
        } else {
            return load();
        }
    } catch (error) {
        return load();
    }
}

// Função para salvar em livro específico
function saveToBook(bookId, reviews) {
    const key = `avaliacoes_${bookId}`;
    localStorage.setItem(key, JSON.stringify(reviews));
}

// Função para carregar de livro específico
function loadFromBook(bookId) {
    const key = `avaliacoes_${bookId}`;
    return JSON.parse(localStorage.getItem(key)) || [];
}

// Lista todos os livros com avaliações
function getAllBooks() {
    const books = {};
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key.startsWith('avaliacoes_')) {
            const bookId = key.replace('avaliacoes_', '');
            const reviews = JSON.parse(localStorage.getItem(key));
            books[bookId] = reviews;
        }
    }
    return books;
}

// Verifica nome duplicado (case insensitive)
function hasReviewByName(nome, reviews) {
    return reviews.some(r => r.nome.toLowerCase() === nome.toLowerCase());
}

// UI helpers
function showMessage(text, isError = false) {
    const msg = $('mensagem');
    if (msg) {
        msg.textContent = text;
        msg.style.color = isError ? '#b91c1c' : '#15803d';
        setTimeout(() => msg.textContent = '', 3000);
    }
}

function updateStarsUI(rating) {
    const stars = document.querySelectorAll('#rating-input .star');
    stars.forEach((star, index) => {
        star.classList.toggle('filled', index < rating);
    });
}

function clearForm() {
    if ($('nome')) $('nome').value = '';
    if ($('comentario')) $('comentario').value = '';
    currentRating = 0;
    updateStarsUI(0);
    editingId = null;
}

// Renderização
async function renderReviews() {
    if (!LIVRO_DADOS || !LIVRO_ID) return;
    
    // Carregar avaliações do banco de dados
    const reviews = await loadFromDatabase();
    const container = $('cards');
    if (!container) return;
    
    container.innerHTML = '';

    // Atualiza média e contagem
    const mediaStarsElement = $('estrelas-media');
    if (mediaStarsElement) {
        const mediaStars = mediaStarsElement.querySelectorAll('.star');
        if (reviews.length > 0) {
            const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
            mediaStars.forEach((star, i) => star.classList.toggle('filled', i < Math.round(avg)));
            if ($('numero-avaliacoes')) {
                const avg = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1);
                $('numero-avaliacoes').textContent = `${reviews.length} avaliação(ões) | Média: ${avg}★`;
            }
        } else {
            mediaStars.forEach(star => star.classList.remove('filled'));
            if ($('numero-avaliacoes')) {
                $('numero-avaliacoes').textContent = `0 avaliações`;
            }
            container.innerHTML = '<p style="color:#666">Nenhuma avaliação ainda para este livro.</p>';
            return;
        }
    }

    // Renderiza cards simples
    reviews.forEach(review => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="avatar" style="background:#007841">
                ${review.nome.charAt(0).toUpperCase()}
            </div>
            <div class="card-body">
                <h4>${review.nome}</h4>
                <div class="estrelas">
                    ${'★'.repeat(review.rating)}${'☆'.repeat(5-review.rating)}
                </div>
                <p>${review.comentario}</p>
                <small>${review.data}</small>
            </div>
            <div class="card-actions">
                <button class="btn btn-primary btn-editar" data-id="${review.id}">Editar</button>
                <button class="btn btn-danger btn-excluir" data-id="${review.id}">Excluir</button>
            </div>
        `;
        
        // Anexar eventos aos botões
        const btnEditar = card.querySelector('.btn-editar');
        const btnExcluir = card.querySelector('.btn-excluir');
        
        btnEditar.addEventListener('click', () => {
            editReview(review.id);
        });
        
        btnExcluir.addEventListener('click', () => {
            deleteReview(review.id);
        });
        
        container.appendChild(card);
    });
}

// CRUD Operations
async function addReview(dados) {
    if (!LIVRO_DADOS || !LIVRO_ID) {
        showMessage('Erro: dados do livro não encontrados!', true);
        return false;
    }
    
    try {
        // Preparar dados para enviar ao banco
        const dadosBanco = {
            livro_id: LIVRO_ID,
            livroTitulo: LIVRO_DADOS.titulo,
            nome: dados.nome,
            rating: dados.rating,
            comentario: dados.comentario
        };
        
        // Enviar para o banco de dados
        const resposta = await fetch('../php/salvar_avaliacao.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(dadosBanco)
        });
        
        const resultado = await resposta.json();
        
        if (resultado.success) {
            // Também salvar no localStorage como backup
            const reviews = load();
            dados.id = resultado.id || Date.now();
            dados.data = new Date().toLocaleDateString('pt-BR');
            dados.livroId = LIVRO_ID;
            dados.livroTitulo = LIVRO_DADOS.titulo;
            reviews.push(dados);
            save(reviews);
            
            showMessage(`Avaliação salva com sucesso!`);
            return true;
        } else {
            showMessage(`Erro: ${resultado.message}`, true);
            return false;
        }
    } catch (error) {
        // Fallback para localStorage se banco falhar
        const reviews = load();
        if (hasReviewByName(dados.nome, reviews)) {
            showMessage(`Você já fez uma avaliação com este nome.`, true);
            return false;
        }
        
        dados.id = Date.now();
        dados.data = new Date().toLocaleDateString('pt-BR');
        dados.livroId = LIVRO_ID;
        dados.livroTitulo = LIVRO_DADOS.titulo;
        reviews.push(dados);
        save(reviews);
        
        showMessage(`Avaliação salva com sucesso!`);
        return true;
    }
}

// Tornar função global
window.editReview = async function(id) {
    // Primeiro, tentar carregar do banco de dados
    try {
        const reviews = await loadFromDatabase();
        const review = reviews.find(r => r.id == id); // Usar == para comparação flexível
        
        if (review) {
            
            if ($('nome')) $('nome').value = review.nome;
            if ($('comentario')) $('comentario').value = review.comentario;
            currentRating = review.rating;
            updateStarsUI(currentRating);
            editingId = id;
            
            if ($('form-avaliacao')) {
                $('form-avaliacao').classList.remove('hidden');
                $('form-avaliacao').scrollIntoView({ behavior: 'smooth' });
            }
            
            showMessage('Dados carregados para edição. Faça as alterações e clique em Salvar.', false);
        } else {
            showMessage('Avaliação não encontrada!', true);
        }
    } catch (error) {
        
        // Fallback para localStorage
        const reviews = load();
        const review = reviews.find(r => r.id == id);
        
        if (review) {
            if ($('nome')) $('nome').value = review.nome;
            if ($('comentario')) $('comentario').value = review.comentario;
            currentRating = review.rating;
            updateStarsUI(currentRating);
            editingId = id;
            
            if ($('form-avaliacao')) {
                $('form-avaliacao').classList.remove('hidden');
            }
            
            showMessage('Dados carregados para edição (modo local).', false);
        } else {
            showMessage('Avaliação não encontrada!', true);
        }
    }
}

async function updateReview(id, dados) {
    try {
        // Preparar dados para atualizar no banco
        const dadosAtualizacao = {
            id: id,
            nome: dados.nome,
            rating: dados.rating,
            comentario: dados.comentario
        };
        
        // Enviar para o banco de dados
        const resposta = await fetch('../php/salvar_avaliacao.php', {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(dadosAtualizacao)
        });
        
        const resultado = await resposta.json();
        
        if (resultado.success) {
            // Também atualizar no localStorage
            const reviews = load();
            const index = reviews.findIndex(r => r.id === id);
            if (index !== -1) {
                reviews[index] = { ...reviews[index], ...dados };
                save(reviews);
            }
            
            showMessage(`Avaliação atualizada com sucesso!`);
            return true;
        } else {
            showMessage(`Erro ao atualizar: ${resultado.message}`, true);
            return false;
        }
    } catch (error) {
        
        // Fallback para localStorage
        const reviews = load();
        const index = reviews.findIndex(r => r.id === id);
        if (index !== -1) {
            reviews[index] = { ...reviews[index], ...dados };
            save(reviews);
            showMessage(`Avaliação atualizada localmente!`);
            return true;
        } else {
            showMessage('Erro: Avaliação não encontrada!', true);
            return false;
        }
    }
}

// Tornar função global
window.deleteReview = async function(id) {
    if (!confirm('Tem certeza que deseja excluir esta avaliação?')) return;
    
    try {
        // Tentar excluir do banco de dados
        const resposta = await fetch('../php/salvar_avaliacao.php', {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ id: id })
        });
        
        const resultado = await resposta.json();
        
        if (resultado.success) {
            // Também remover do localStorage
            const reviews = load().filter(r => r.id != id);
            save(reviews);
            
            showMessage(`Avaliação excluída com sucesso!`);
            await renderReviews(); // Recarregar do banco
        } else {
            showMessage(`Erro ao excluir: ${resultado.message}`, true);
        }
    } catch (error) {
        // Fallback para localStorage se banco falhar
        const reviews = load().filter(r => r.id != id);
        save(reviews);
        showMessage(`Avaliação excluída localmente!`);
        renderReviews();
    }
}

// Função para mostrar estatísticas de todos os livros
function showAllBooksStats() {
    const allBooks = getAllBooks();
    
    Object.keys(allBooks).forEach(bookId => {
        const reviews = allBooks[bookId];
        const avgRating = reviews.length > 0 
            ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
            : 0;
    });
}

// Verificação de login
async function verificarLogin() {
    try {
        const resp = await fetch("../php/verificar.php");
        const dados = await resp.json();
        
        if (!dados.logado) {
            if (confirm("Você precisa estar logado para avaliar livros. Deseja fazer login?")) {
                window.location.href = "index.html";
            } else {
                // Permitir visualizar avaliações, mas não criar
                const botaoAvaliar = document.getElementById('abrir-form');
                if (botaoAvaliar) {
                    botaoAvaliar.style.display = 'none';
                }
                
                const alerta = document.createElement('div');
                alerta.className = 'alert alert-warning mt-3';
                alerta.innerHTML = '<strong>Login necessário:</strong> Faça login para avaliar este livro.';
                document.querySelector('main').insertBefore(alerta, document.getElementById('form-avaliacao'));
            }
            return false;
        }
        
        return true;
    } catch (error) {
        console.error("Erro ao verificar login:", error);
        return false;
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', async () => {
    // Inicializar dados do livro
    LIVRO_INFO = obterDadosLivro();
    LIVRO_ID = LIVRO_INFO.id;
    LIVRO_DADOS = LIVRO_INFO.dados;
    STORAGE_KEY = `avaliacoes_${LIVRO_ID}`;
    
    await renderReviews(); // Aguardar carregamento do banco
    showAllBooksStats(); // Mostra stats no console
    
    // Verificar se o usuário está logado
    const estaLogado = await verificarLogin();

    if ($('abrir-form')) {
        $('abrir-form').addEventListener('click', () => {
            if ($('form-avaliacao')) {
                $('form-avaliacao').classList.remove('hidden');
            }
        });
    }

    if ($('cancelar')) {
        $('cancelar').addEventListener('click', () => {
            if ($('form-avaliacao')) {
                $('form-avaliacao').classList.add('hidden');
            }
            clearForm();
        });
    }

    // Sistema de estrelas
    document.querySelectorAll('#rating-input .star').forEach(star => {
        star.addEventListener('click', (e) => {
            currentRating = parseInt(e.target.dataset.value);
            updateStarsUI(currentRating);
        });
    });

    // Form submit
    if ($('salvar')) {
        $('salvar').addEventListener('click', async () => {
            const dados = {
                nome: $('nome') ? $('nome').value.trim() : '',
                comentario: $('comentario') ? $('comentario').value.trim() : '',
                rating: currentRating
            };

            if (!dados.nome || !dados.comentario || !dados.rating) {
                showMessage('Preencha todos os campos e escolha uma nota!', true);
                return;
            }

            let success;
            if (editingId) {
                success = await updateReview(editingId, dados);
            } else {
                success = await addReview(dados);
            }

            if (success && $('form-avaliacao')) {
                $('form-avaliacao').classList.add('hidden');
                clearForm();
                await renderReviews(); // Recarregar do banco
            }
        });
    }
});


