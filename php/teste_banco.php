<?php
// Teste simples de conexão e consulta
header('Content-Type: application/json');

try {
    require_once 'conexao.php';
    
    // Testar conexão
    if ($conexao->connect_error) {
        throw new Exception("Erro de conexão: " . $conexao->connect_error);
    }
    
    // Testar se a tabela existe
    $result = $conexao->query("SHOW TABLES LIKE 'avaliacoes'");
    if ($result->num_rows === 0) {
        throw new Exception("Tabela 'avaliacoes' não existe");
    }
    
    // Contar registros
    $result = $conexao->query("SELECT COUNT(*) as total FROM avaliacoes");
    $row = $result->fetch_assoc();
    $total = $row['total'];
    
    // Buscar algumas avaliações
    $result = $conexao->query("SELECT * FROM avaliacoes LIMIT 5");
    $avaliacoes = [];
    while ($row = $result->fetch_assoc()) {
        $avaliacoes[] = $row;
    }
    
    echo json_encode([
        'success' => true,
        'message' => 'Conexão OK',
        'total_avaliacoes' => $total,
        'avaliacoes_exemplo' => $avaliacoes,
        'estrutura_tabela' => true
    ]);
    
} catch (Exception $e) {
    echo json_encode([
        'success' => false,
        'message' => $e->getMessage()
    ]);
}
?>