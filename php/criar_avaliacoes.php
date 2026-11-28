<?php
header('Content-Type: application/json');
require_once 'conexao.php';

// Verificar se a tabela avaliacoes existe
$result = $conexao->query("SHOW TABLES LIKE 'avaliacoes'");
if ($result->num_rows == 0) {
    // Criar a tabela se não existir
    $sql = "CREATE TABLE avaliacoes (
        id_avaliacao int NOT NULL AUTO_INCREMENT,
        livro_id varchar(255) NOT NULL,
        livro_titulo varchar(255) NOT NULL,
        nome_avaliador varchar(100) NOT NULL,
        rating int NOT NULL CHECK (rating >= 1 AND rating <= 5),
        comentario text NOT NULL,
        data_avaliacao datetime DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (id_avaliacao),
        INDEX idx_livro_id (livro_id),
        INDEX idx_data (data_avaliacao)
    )";
    
    if ($conexao->query($sql)) {
        echo json_encode(['status' => 'Tabela avaliacoes criada com sucesso']);
    } else {
        echo json_encode(['status' => 'Erro ao criar tabela: ' . $conexao->error]);
        exit;
    }
} else {
    echo json_encode(['status' => 'Tabela avaliacoes já existe']);
}

// Verificar se há dados na tabela
$result = $conexao->query("SELECT COUNT(*) as total FROM avaliacoes");
$row = $result->fetch_assoc();

if ($row['total'] == 0) {
    // Inserir dados de exemplo
    $avaliacoes_exemplo = [
        ['Diário de um Banana: Um Romance em Quadrinhos', 'Diário de um Banana: Um Romance em Quadrinhos', 'Ana Silva', 5, 'Livro muito divertido! Meu filho adorou e eu também me diverti lendo.'],
        ['O Pequeno Príncipe', 'O Pequeno Príncipe', 'João Santos', 5, 'Uma obra-prima atemporal que emociona e ensina lições valiosas sobre a vida.'],
        ['Harry Potter e a Pedra Filosofal', 'Harry Potter e a Pedra Filosofal', 'Maria Oliveira', 5, 'Simplesmente mágico! Uma história que cativa desde a primeira página.'],
        ['Dom Casmurro', 'Dom Casmurro', 'Carlos Lima', 4, 'Clássico da literatura brasileira. A narrativa de Machado é envolvente.'],
        ['O cortiço', 'O cortiço', 'Fernanda Costa', 4, 'Retrato realista da sociedade brasileira. Uma leitura importante e reflexiva.']
    ];
    
    $stmt = $conexao->prepare("INSERT INTO avaliacoes (livro_id, livro_titulo, nome_avaliador, rating, comentario) VALUES (?, ?, ?, ?, ?)");
    
    foreach ($avaliacoes_exemplo as $avaliacao) {
        $stmt->bind_param("sssis", $avaliacao[0], $avaliacao[1], $avaliacao[2], $avaliacao[3], $avaliacao[4]);
        $stmt->execute();
    }
    
    echo json_encode(['status' => 'Dados de exemplo inseridos com sucesso', 'inseridos' => count($avaliacoes_exemplo)]);
} else {
    echo json_encode(['status' => 'Tabela já possui dados', 'total' => $row['total']]);
}

$conexao->close();
?>