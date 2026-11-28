// livrosData.js

const livros = [
  {
    titulo: "Diário de um Banana: Um Romance em Quadrinhos",
    descricao: "É o primeiro livro da série de Jeff Kinney que narra as desventuras de Greg Heffley, um garoto de 11 anos no ensino fundamental.",
    preco: "R$ 29,90",
    imagem: "../img/diariodeumabanana2_livro.jpg",
    autor: "Jeff Kinney",
    ano: "2007",
    editora: "V&R",
    cdd: "233.1",
    genero: "infantil/humor",
    paginas: 244
  },
  {
    titulo: "Diário de um Banana: Rodrick é o Cara",
    descricao: "Greg Heffley tenta lidar com seu irmão mais velho, Rodrick, que sabe um segredo embaraçoso e não pensa duas vezes antes de usar isso contra ele.",
    preco: "R$41,80",
    imagem: "../img/diariodeumabanana3_livro.jpg",
    autor: "Jeff Kinney",
    ano: "2007",
    editora: "V&R",
    cdd: "377.9",
    genero: "infantil/humor",
    paginas: 224
  },
  {
    titulo: "Diário de um Banana: Toque de Queijo",
    descricao: "Greg Heffley e seu melhor amigo Rowley acidentalmente encontram um pedaço de queijo bolorento no chão da quadra da escola. A lenda do queijo diz que qualquer um que o tocar ganhará o toque, ficando isolado dos outros até passar para outra pessoa.",
    preco: "R$ 35,90",
    imagem: "../img/diariodeumabanana4_livro.jpg",
    autor: "Jeff Kinney",
    ano: "2007",
    editora: "V&R",
    cdd: "498.0",
    genero: "infantil/humor",
    paginas: 214
  },
  {
    titulo: "Diário de um Banana: Dias de Cão",
    descricao: "As férias de verão de Greg são cheias de confusões quando ele tenta conciliar seu desejo de jogar videogame em casa com o plano da sua mãe de promover atividades em família ao ar livre.",
    preco: "R$ 49,90",
    imagem: "../img/diariodeumbanana_livro.jpg",
    autor: "Jeff Kinney",
    ano: "2009",
    editora: "V&R",
    cdd: "631.7",
    genero: "infantil/humor",
    paginas: 210
  },
  {
    titulo: "Harry Potter e o Prisioneiro de Azkaban",
    descricao: "É o início do terceiro ano na escola de bruxaria Hogwarts. Harry, Ron e Hermione têm muito o que aprender. Mas uma ameaça ronda a escola e ela se chama Sirius Black.",
    preco: "R$ 32,90",
    imagem: "../img/harrypotter2_livro.jpg",
    autor: "J.K. Rowling",
    ano: "1999",
    editora: "Rocco",
    cdd: "133.9",
    genero: "fantasia/aventura",
    paginas: 348
  },
  {
    titulo: "Harry Potter e a Câmara Secreta",
    descricao: "Após as sofríveis férias na casa dos tios, Harry Potter se prepara para voltar a Hogwarts e começar seu segundo ano na escola de bruxos.",
    preco: "R$ 48,90",
    imagem: "../img/harrypotter3_livro.jpg",
    autor: "J.K. Rowling",
    ano: "1998",
    editora: "Rocco",
    cdd: "391.6",
    genero: "fantasia/aventura",
    paginas: 288
  },
  {
    titulo: "Harry Potter e a Criança Amaldiçoada",
    descricao: "Acompanha a vida de Harry, agora chefe do Ministério da Magia, e seu filho Alvo, que sofre com a pressão do legado familiar. A amizade de Alvo com Scorpius Malfoy, filho de Draco, é um ponto central.",
    preco: "R$ 31,99",
    imagem: "../img/harrypotter4_livro.jpg",
    autor: "J.K. Rowling",
    ano: "2016",
    editora: "Rocco",
    cdd: "532.6",
    genero: "fantasia/aventura",
    paginas: 368
  },
  {
    titulo: "Harry Potter e a Pedra Filosofal",
    descricao: "Harry Potter é um garoto órfão que vive infeliz com seus tios, os Dursleys. Ele recebe uma carta contendo um convite para ingressar em Hogwarts, uma famosa escola especializada em formar jovens bruxos.",
    preco: "R$ 49,90",
    imagem: "../img/pedrafilosofal.jpg",
    autor: "J.K. Rowling",
    ano: "1997",
    editora: "Rocco",
    cdd: "123.6",
    genero: "fantasia/aventura",
    paginas: 224
  },
  {
    titulo: "O Guarani",
    descricao: "Narra as relações entre o indígena Goitacá Peri e a família portuguesa Mariz no século XVII.",
    preco: "R$ 45,90",
    imagem: "../img/oguarani_livro.jpg",
    autor: "José de Alencar",
    ano: "1857",
    editora: "L&PM Pocket",
    cdd: "121.3",
    genero: "ficção",
    paginas: 384
  },
  {
    titulo: "Neuromancer",
    descricao: "contando a história de Case, um hacker que, após ser punido com um dano neural por roubar seus chefes, é contratado por um misterioso empregador.",
    preco: "R$ 56,00",
    imagem: "../img/Neuromancer.png",
    autor: "William Gibson",
    ano: "1984",
    editora: "Aleph",
    cdd: "312.2",
    genero: "ficção/ficção científica",
    paginas: 320
  },
  {
    titulo: "Nineteen Eighty-Four",
    descricao: "Neste livro narra que vive sob um regime totalitário em que o governo (o Partido, liderado pelo Grande Irmão) monitora e controla constantemente os cidadãos.",
    preco: "R$ 31,00",
    imagem: "../img/1984.jpg",
    autor: "George Orwell",
    ano: "1949",
    editora: "Book&Coffee",
    cdd: "543.0",
    genero: "ficção",
    paginas: 416
  },
  {
    titulo: "Admirável Mundo Novo",
    descricao: "Se passa em uma sociedade futura onde a estabilidade é alcançada através do controle totalitário e da manipulação genética e psicológica.",
    preco: "R$ 29,90",
    imagem: "../img/novomundo.jpg",
    autor: "Aldous Huxley",
    ano: "1932",
    editora: "Biblioteca Azul",
    cdd: "766.5",
    genero: "ficção",
    paginas: 320
  },
  {
    titulo: "E o vento levou",
    descricao: "Scarlett O'Hara é uma jovem mimada que consegue tudo o que quer. No entanto, algo falta em sua vida: o amor de Ashley Wilkes, um nobre sulista que deve se casar com a sua prima Melanie.",
    preco: "R$ 19,90",
    imagem: "../img/eoventolevou.jpg",
    autor: "Margaret Mitchell",
    ano: "1936",
    editora: "Record",
    cdd: "453.2",
    genero: "romance",
    paginas: 64
  },
  {
    titulo: "Dom Casmurro",
    descricao: "Narra a história de Bento Santiago (Bentinho), que, já idoso, tenta reconstruir sua vida e entender se sua esposa, Capitu, o traiu com seu melhor amigo, Escobar.",
    preco: "R$ 20,00",
    imagem: "../img/domcasmurro_livro.jpg",
    autor: "Machado de Assis",
    ano: "1899",
    editora: "Livraria Garnier",
    cdd:"869.3",
    genero: "romance",
    paginas: 136
  },
  {
    titulo: "Vidas Secas",
    descricao: "narra a jornada de uma família de retirantes, Fabiano, Sinhá Vitória, os dois filhos e a cachorra Baleia, que foge da seca no sertão nordestino",
    preco: "R$ 22,00",
    imagem: "../img/vidassecas_livro.jpg",
    autor: "Graciliano Ramos",
    ano:"1938",
    editora: "Grupo Editorial Record",
    cdd:"978.6",
    genero: "romance",
    paginas: 121
  },
  {
    titulo: "O cortiço",
    descricao: "Retrata a vida em um cortiço no Rio de Janeiro do século XIX, criticando a exploração e as péssimas condições sociais da época.",
    preco: "R$ 15,00",
    imagem: "../img/ocortico_livro.jpg",
    autor: "Aluísio Azevedo",
    ano:"1890",
    editora: "Ática",
    cdd:"224.9",
    genero: "romance",
    paginas: 160
  },
  {
    titulo: "As aventuras de Sherlock Holmes",
    descricao: "Acompanha as investigações do detetive genial Sherlock Holmes e seu parceiro, o Dr. Watson.",
    preco: "R$ 43,10",
    imagem: "../img/asaventurasdesherlock.jpg",
    autor: "Árthur Conan Doyle",
    ano:"1892",
    editora: "HarperCollins",
    cdd:"134.5",
    genero: "aventura",
    paginas: 208
  },
  {
    titulo: "O cão dos Baskervilles",
    descricao: "Sherlock Holmes e Dr. Watson investigam a morte de Sir Charles Baskerville e uma maldição que assombra sua família.",
    preco: "R$ 52,30",
    imagem: "../img/ocao.jpg",
    autor: "Árthur Conan Doyle",
    ano: "1902",
    editora: "Principis",
    cdd: "345.9",
    genero: "aventura",
    paginas: 200
  },
  {
    titulo: "O Signo dos Quatro",
    descricao: "narra a investigação de Sherlock Holmes e Dr. Watson sobre o desaparecimento do pai de Mary Morstan, que resultou em um mistério envolvendo um tesouro roubado, vingança e um pacto secreto entre quatro homens.",
    preco: "R$ 59,99",
    imagem: "../img/osigno.jpg",
    autor: "Árthur Conan Doyle",
    ano: "1890",
    editora: "Principis",
    cdd: "125.1",
    genero: "aventura",
    paginas: 240
  },
  {
    titulo: "O Vale do Medo",
    descricao: "Começa com o assassinato do proprietário John Douglas em uma mansão inglesa aparentemente impenetrável.",
    preco: "R$ 49,90",
    imagem: "../img/valedomedo.jpg",
    autor: "Árthur Conan Doyle",
    ano: "1915",
    editora: "Principis",
    cdd: "854.3",
    genero: "aventura",
    paginas: 224
  },
];

document.addEventListener("DOMContentLoaded", () => {
  const botoes = document.querySelectorAll(".ver-detalhes");

  botoes.forEach(botao => {
    botao.addEventListener("click", () => {
      const titulo = botao.getAttribute("data-title");
      const livro = livros.find(l => l.titulo === titulo);

      if (livro) {
        localStorage.setItem("livroSelecionado", JSON.stringify(livro));
        window.location.href = "detalhes.html";
      } else {
        console.error("Livro não encontrado:", titulo);
      }
    });
  });
});

