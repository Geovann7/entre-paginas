
<h1 align="center">Entre Páginas</h1>

<p align="center">
  Sistema Web de Biblioteca | Projeto Acadêmico
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/PHP-777BB4?style=for-the-badge&logo=php&logoColor=white" />
  <img src="https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white" />
  <img src="https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Projeto-Acadêmico-8B5CF6?style=flat-square" />
  <img src="https://img.shields.io/badge/PUCPR-Engenharia%20de%20Software-B91C1C?style=flat-square" />
  <img src="https://img.shields.io/badge/Semestre-2025.2-2563EB?style=flat-square" />
</p>

---

## Sobre o projeto

O Entre Páginas é um sistema web de biblioteca desenvolvido no
segundo semestre do curso de Engenharia de Software da
Pontifícia Universidade Católica do Paraná (PUCPR), durante
a disciplina de Desenvolvimento Web.

O projeto apresenta uma plataforma digital voltada à
consulta de livros, ao gerenciamento de usuários, à avaliação
de obras literárias, à doação de livros e ao registro de pedidos.

A aplicação integra tecnologias de front-end e back-end,
utilizando um banco de dados relacional para o armazenamento
e gerenciamento das informações.

O sistema foi desenvolvido com finalidade acadêmica,
permitindo aplicar na prática os conhecimentos adquiridos
durante a disciplina.

---

##  Objetivos

- Desenvolver uma aplicação web interativa.
- Integrar front-end, back-end e banco de dados.
- Implementar cadastro e autenticação de usuários.
- Organizar informações de um catálogo literário.
- Desenvolver interfaces para diferentes perfis de usuários.
- Aplicar conceitos de comunicação cliente-servidor.
- Trabalhar com persistência de dados em banco relacional.
- Consolidar os conhecimentos de desenvolvimento Full Stack.

---

## Funcionalidades

### Gerenciamento de usuários

- Cadastro de usuários.
- Login e logout.
- Autenticação por meio de sessões.
- Consulta e edição de perfil.
- Exclusão de conta.
- Interfaces para diferentes tipos de usuários.

### Catálogo de livros

- Visualização de obras literárias.
- Consulta de detalhes dos livros.
- Apresentação de títulos, autores e imagens.
- Navegação pelo catálogo.

### Avaliações

- Avaliação de livros por meio de estrelas.
- Registro de comentários.
- Consulta de avaliações.
- Armazenamento local e integração com o banco de dados.

### Pedidos

- Adição de livros ao carrinho.
- Gerenciamento de itens.
- Cálculo de valores.
- Registro de pedidos.
- Interface de finalização de compra.

### Doações

- Formulário para doação de livros.
- Registro de informações sobre as obras.
- Estrutura de persistência das doações no banco de dados.

### Administração

- Consulta de usuários cadastrados.
- Busca de usuários.
- Interfaces de edição de informações.
- Bloqueio e desbloqueio de usuários.
- Exclusão de usuários.

### Painel do vendedor

- Cadastro de e-books.
- Registro de títulos, autores e preços.
- Integração com o banco de dados.

---

## Tecnologias utilizadas

| Tecnologia | Finalidade |
|------------|------------|
| HTML5 | Estruturação das páginas web |
| CSS3 | Estilização e identidade visual |
| JavaScript | Interatividade e manipulação do DOM |
| PHP | Processamento de dados no servidor |
| MySQL | Persistência e gerenciamento de dados |
| Bootstrap | Componentes e organização visual |
| Font Awesome | Ícones da interface |
| Fetch API | Comunicação assíncrona com o servidor |
| LocalStorage | Armazenamento de informações no navegador |

---

## Arquitetura da aplicação

O sistema utiliza uma arquitetura cliente-servidor,
integrando três componentes principais:

- **Front-end:** responsável pelas interfaces e pela interação
  com os usuários.
- **Back-end:** responsável pelo processamento das requisições,
  autenticação e operações relacionadas aos dados.
- **Banco de dados:** responsável pelo armazenamento das
  informações da aplicação.

```text
Usuário
   │
   ▼
Front-end (HTML, CSS e JavaScript)
   │
   ▼
Back-end (PHP)
   │
   ▼
Banco de Dados (MySQL)
```

---

## Estrutura do projeto

```text
entre-paginas/
│
├── home/
│   ├── index.html
│   ├── index_cad.html
│   ├── index_red.html
│   ├── index_contaA.html
│   ├── index_contaC.html
│   ├── index_contaV.html
│   ├── detalhes.html
│   ├── avaliacao.html
│   ├── doacao.html
│   ├── finalizar_compra.html
│   └── demais páginas
│
├── img/
│   └── Imagens, capas e elementos visuais
│
├── js/
│   └── Scripts JavaScript
│
├── php/
│   └── Processamento e integração com o banco
│
├── style/
│   └── style.css
│
├── bd_projeto_final.sql
├── Observacao.txt
└── README.md
```

---

## Banco de dados

O projeto utiliza um banco de dados relacional denominado
`projeto_final`, contendo as seguintes tabelas:

| Tabela | Finalidade |
|--------|------------|
| usuario | Informações dos usuários |
| ebooks | Cadastro de livros digitais |
| doacao | Registro de doações |
| pedidos | Registro de pedidos |
| avaliacoes | Avaliações e comentários dos livros |

O script SQL para criação das tabelas está disponível
no arquivo `bd_projeto_final.sql`.

---

## Como executar o projeto

### Pré-requisitos

- Servidor web com suporte a PHP.
- MySQL ou MariaDB.
- XAMPP, Laragon ou WampServer.
- Navegador web.

### 1. Obtenha os arquivos

Baixe os arquivos deste repositório e coloque a pasta
do projeto no diretório do servidor web local.

No XAMPP, utilize:

```text
C:\xampp\htdocs\entre-paginas
```

### 2. Inicie os serviços

Inicie o servidor Apache e o serviço MySQL.

### 3. Configure o banco de dados

Acesse o phpMyAdmin e crie um banco de dados
com o nome:

```sql
CREATE DATABASE projeto_final;
```

Importe o arquivo:

```text
bd_projeto_final.sql
```

### 4. Configure a conexão

Ajuste as configurações locais de conexão com o
banco de dados nos seguintes arquivos:

```text
php/conexao.php
php/salvar_ebook.php
php/salvar_pedido.php
```

Utilize as credenciais do seu ambiente local.
Não publique senhas reais no repositório.

### 5. Acesse a aplicação

Abra o navegador e acesse:

```text
http://localhost/entre-paginas/home/index.html
```

---

## Aprendizados adquiridos

Durante o desenvolvimento do projeto, foram aplicados
conhecimentos relacionados a:

- Desenvolvimento de interfaces web.
- Programação front-end e back-end.
- Manipulação do DOM com JavaScript.
- Comunicação cliente-servidor.
- Requisições assíncronas.
- Modelagem e gerenciamento de bancos de dados.
- Consultas e operações SQL.
- Autenticação e gerenciamento de sessões.
- Organização de arquivos e código-fonte.
- Integração de diferentes tecnologias.

---

## Contexto acadêmico

| Informação | Descrição |
|------------|-----------|
| Instituição | Pontifícia Universidade Católica do Paraná |
| Escola | Escola Politécnica |
| Curso | Engenharia de Software |
| Disciplina | Desenvolvimento Web |
| Período | 2º semestre |
| Ano letivo | 2025/2 |
| Professor | Giulio Domenico Bordin |

### Resultados de aprendizagem

**RA1 — Desenvolvimento Front-End**

Construção de páginas web dinâmicas com autonomia.

**RA2 — Desenvolvimento Back-End**

Comunicação entre cliente e servidor web, com
persistência de dados em banco de dados relacional.

---

<p align="center">
  Desenvolvido com aprendizado e dedicação em grupo.
</p>
