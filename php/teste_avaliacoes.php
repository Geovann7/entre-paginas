<?php
header('Content-Type: application/json');
require_once 'conexao.php';

// Verificar se a tabela existe e tem dados
$result = $conexao->query("SELECT COUNT(*) as total FROM avaliacoes");
$row = $result->fetch_assoc();
$total = $row['total'];

echo json_encode([
    'tabela_existe' => true,
    'total_avaliacoes' => $total
]);

if ($total > 0) {
    echo "<br><br>Primeiras 5 avaliações:<br>";
    $result = $conexao->query("SELECT * FROM avaliacoes LIMIT 5");
    
    while ($row = $result->fetch_assoc()) {
        echo json_encode($row, JSON_PRETTY_PRINT) . "<br><br>";
    }
}

$conexao->close();
?>