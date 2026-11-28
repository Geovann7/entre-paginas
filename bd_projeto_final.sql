USE projeto_final; 
CREATE TABLE usuario (
  id_usuario int NOT NULL AUTO_INCREMENT,
  pnome_usuario varchar(25) NOT NULL,
  unome_usuario varchar(25) NOT NULL,
  telefone_usuario varchar(20) NOT NULL,
  email_usuario varchar(50) NOT NULL UNIQUE,
  cpf_usuario varchar(15) NOT NULL,
  senha_usuario varchar(8) NOT NULL,
  maioridade varchar(5) NOT NULL,
  data_usuario datetime DEFAULT CURRENT_TIMESTAMP,
  tipo_usuario varchar(30) NOT NULL,
  endereco_usuario varchar(200) NOT NULL,
  PRIMARY KEY (id_usuario)
);

CREATE TABLE ebooks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(200),
    autor VARCHAR(200),
    preco DECIMAL(10,2),
    doacao VARCHAR(10)
);

CREATE TABLE doacao (
  id_doacao INT NOT NULL AUTO_INCREMENT,
  id_usuario INT NOT NULL,
  titulo_livro VARCHAR(100) NOT NULL,
  autor_livro VARCHAR(100),
  genero_livro VARCHAR(50),
  estado_livro VARCHAR(50),
  descricao TEXT,
  data_doacao DATETIME DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id_doacao),
  FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario)
);

CREATE TABLE pedidos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome_livro VARCHAR(200),
    quantidade INT,
    valor_total DECIMAL(10,2),
    pagamento VARCHAR(50)
);

CREATE TABLE avaliacoes (
  id_avaliacao INT NOT NULL AUTO_INCREMENT,
  livro_id VARCHAR(255) NOT NULL,
  livro_titulo VARCHAR(255) NOT NULL,
  nome_avaliador VARCHAR(100) NOT NULL,
  avaliacao INT NOT NULL CHECK (avaliacao >= 1 AND avaliacao <= 5),
  comentario TEXT NOT NULL,
  data_avaliacao DATETIME DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id_avaliacao),
  INDEX idx_livro_id (livro_id),
  INDEX idx_data (data_avaliacao)
) ENGINE=InnoDB;




