<?php
header('Content-Type: application/json');
require_once 'conexao.php';

// Verificar se é uma requisição POST
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Obter dados do POST ou JSON
    $input = json_decode(file_get_contents('php://input'), true);
    if (!$input) {
        $input = $_POST;
    }
    
    // Validar dados obrigatórios
    if (empty($input['livro_id']) || empty($input['nome']) || 
        empty($input['rating']) || empty($input['comentario'])) {
        echo json_encode([
            'success' => false,
            'message' => 'Todos os campos são obrigatórios'
        ]);
        exit;
    }
    
    $livro_id = trim($input['livro_id']);
    $livro_titulo = trim($input['livroTitulo'] ?? $input['livro_titulo'] ?? 'Livro');
    $nome = trim($input['nome']);
    $rating = (int)$input['rating'];
    $comentario = trim($input['comentario']);
    
    // Validar rating
    if ($rating < 1 || $rating > 5) {
        echo json_encode([
            'success' => false,
            'message' => 'A nota deve ser entre 1 e 5'
        ]);
        exit;
    }
    
    // Verificar se já existe avaliação deste nome para este livro
    $stmt = $conexao->prepare("SELECT id_avaliacao FROM avaliacoes WHERE livro_id = ? AND nome_avaliador = ?");
    $stmt->bind_param("ss", $livro_id, $nome);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if ($result->num_rows > 0) {
        echo json_encode([
            'success' => false,
            'message' => 'Você já avaliou este livro'
        ]);
        exit;
    }
    
    // Inserir nova avaliação
    $stmt = $conexao->prepare("INSERT INTO avaliacoes (livro_id, livro_titulo, nome_avaliador, avaliacao, comentario) VALUES (?, ?, ?, ?, ?)");
    $stmt->bind_param("sssis", $livro_id, $livro_titulo, $nome, $rating, $comentario);
    
    if ($stmt->execute()) {
        echo json_encode([
            'success' => true,
            'message' => 'Avaliação salva com sucesso!',
            'id' => $conexao->insert_id
        ]);
    } else {
        echo json_encode([
            'success' => false,
            'message' => 'Erro ao salvar avaliação: ' . $conexao->error
        ]);
    }
    
    $stmt->close();
    
// Verificar se é uma requisição GET para buscar avaliações
} elseif ($_SERVER['REQUEST_METHOD'] === 'GET') {
    
    if (isset($_GET['livro_id'])) {
        // Buscar avaliações de um livro específico
        $livro_id = $_GET['livro_id'];
        
        $stmt = $conexao->prepare("SELECT * FROM avaliacoes WHERE livro_id = ? ORDER BY data_avaliacao DESC");
        $stmt->bind_param("s", $livro_id);
        $stmt->execute();
        $result = $stmt->get_result();
        
        $avaliacoes = [];
        while ($row = $result->fetch_assoc()) {
            $avaliacoes[] = [
                'id' => (int)$row['id_avaliacao'],
                'nome' => $row['nome_avaliador'],
                'rating' => (int)$row['avaliacao'],
                'comentario' => $row['comentario'],
                'data' => date('d/m/Y', strtotime($row['data_avaliacao'])),
                'livroTitulo' => $row['livro_titulo']
            ];
        }
        
        // Calcular estatísticas
        $total = count($avaliacoes);
        $media = $total > 0 ? array_sum(array_column($avaliacoes, 'rating')) / $total : 0;
        
        echo json_encode([
            'success' => true,
            'avaliacoes' => $avaliacoes,
            'total' => $total,
            'media' => round($media, 1)
        ]);
        
    } else {
        // Listar todas as avaliações (para debug)
        $result = $conexao->query("SELECT * FROM avaliacoes ORDER BY data_avaliacao DESC LIMIT 50");
        
        $avaliacoes = [];
        while ($row = $result->fetch_assoc()) {
            $avaliacoes[] = [
                'id' => (int)$row['id_avaliacao'],
                'livro_id' => $row['livro_id'],
                'livro_titulo' => $row['livro_titulo'],
                'nome' => $row['nome_avaliador'],
                'rating' => (int)$row['avaliacao'],
                'comentario' => $row['comentario'],
                'data' => $row['data_avaliacao']
            ];
        }
        
        echo json_encode([
            'success' => true,
            'avaliacoes' => $avaliacoes,
            'total' => count($avaliacoes)
        ]);
    }

// Verificar se é uma requisição PUT para atualizar avaliação
} elseif ($_SERVER['REQUEST_METHOD'] === 'PUT') {
    
    // Obter dados do PUT
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (empty($input['id'])) {
        echo json_encode([
            'success' => false,
            'message' => 'ID da avaliação é obrigatório'
        ]);
        exit;
    }
    
    $id = (int)$input['id'];
    $updates = [];
    $params = [];
    $types = '';
    
    // Verificar quais campos foram enviados para atualização
    if (!empty($input['nome'])) {
        $updates[] = "nome_avaliador = ?";
        $params[] = trim($input['nome']);
        $types .= 's';
    }
    
    if (!empty($input['rating'])) {
        $rating = (int)$input['rating'];
        if ($rating >= 1 && $rating <= 5) {
            $updates[] = "avaliacao = ?";
            $params[] = $rating;
            $types .= 'i';
        }
    }
    
    if (!empty($input['comentario'])) {
        $updates[] = "comentario = ?";
        $params[] = trim($input['comentario']);
        $types .= 's';
    }
    
    if (empty($updates)) {
        echo json_encode([
            'success' => false,
            'message' => 'Nenhum campo válido para atualização'
        ]);
        exit;
    }
    
    // Preparar e executar a query de atualização
    $sql = "UPDATE avaliacoes SET " . implode(', ', $updates) . " WHERE id_avaliacao = ?";
    $params[] = $id;
    $types .= 'i';
    
    $stmt = $conexao->prepare($sql);
    $stmt->bind_param($types, ...$params);
    
    if ($stmt->execute()) {
        if ($stmt->affected_rows > 0) {
            echo json_encode([
                'success' => true,
                'message' => 'Avaliação atualizada com sucesso'
            ]);
        } else {
            echo json_encode([
                'success' => false,
                'message' => 'Nenhuma avaliação foi atualizada - verifique o ID'
            ]);
        }
    } else {
        echo json_encode([
            'success' => false,
            'message' => 'Erro ao atualizar avaliação: ' . $conexao->error
        ]);
    }

// Verificar se é uma requisição DELETE para excluir avaliação
} elseif ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
    
    // Obter dados do DELETE
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (empty($input['id'])) {
        echo json_encode([
            'success' => false,
            'message' => 'ID da avaliação é obrigatório'
        ]);
        exit;
    }
    
    $id = (int)$input['id'];
    
    // Preparar e executar a query de exclusão
    $stmt = $conexao->prepare("DELETE FROM avaliacoes WHERE id_avaliacao = ?");
    $stmt->bind_param("i", $id);
    
    if ($stmt->execute()) {
        if ($stmt->affected_rows > 0) {
            echo json_encode([
                'success' => true,
                'message' => 'Avaliação excluída com sucesso'
            ]);
        } else {
            echo json_encode([
                'success' => false,
                'message' => 'Nenhuma avaliação foi excluída - verifique o ID'
            ]);
        }
    } else {
        echo json_encode([
            'success' => false,
            'message' => 'Erro ao excluir avaliação: ' . $conexao->error
        ]);
    }
}

// Fechar conexão
$conexao->close();
?>