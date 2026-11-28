<?php
session_start();
include_once("conexao.php");

$resposta = [];

// Verificar se o usuário está logado
if (!isset($_SESSION['login'])) {
    $resposta["success"] = false;
    $resposta["message"] = "Usuário não logado";
    echo json_encode($resposta);
    exit;
}

// Verificar método POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    $resposta["success"] = false;
    $resposta["message"] = "Método não permitido";
    echo json_encode($resposta);
    exit;
}

// Receber dados JSON
$json = file_get_contents('php://input');
$dados = json_decode($json, true);

// Validar dados obrigatórios
if (!isset($dados['id']) || empty($dados['id'])) {
    $resposta["success"] = false;
    $resposta["message"] = "ID do usuário não fornecido";
    echo json_encode($resposta);
    exit;
}

$id_usuario = intval($dados['id']);

// Verificar se o usuário existe
$sql_check = "SELECT id_usuario, email_usuario FROM usuario WHERE id_usuario = ?";
$stmt_check = $conexao->prepare($sql_check);
$stmt_check->bind_param("i", $id_usuario);
$stmt_check->execute();
$result_check = $stmt_check->get_result();

if ($result_check->num_rows === 0) {
    $resposta["success"] = false;
    $resposta["message"] = "Usuário não encontrado";
    echo json_encode($resposta);
    exit;
}

// Não permitir que o admin exclua a si mesmo
$usuario_atual = $result_check->fetch_assoc();
if ($usuario_atual['email_usuario'] === $_SESSION['login']) {
    $resposta["success"] = false;
    $resposta["message"] = "Você não pode excluir sua própria conta";
    echo json_encode($resposta);
    exit;
}

// Excluir o usuário
$sql = "DELETE FROM usuario WHERE id_usuario = ?";
$stmt = $conexao->prepare($sql);
$stmt->bind_param("i", $id_usuario);

if ($stmt->execute()) {
    if ($stmt->affected_rows > 0) {
        $resposta["success"] = true;
        $resposta["message"] = "Usuário excluído com sucesso";
    } else {
        $resposta["success"] = false;
        $resposta["message"] = "Nenhum usuário foi excluído";
    }
} else {
    $resposta["success"] = false;
    $resposta["message"] = "Erro ao excluir usuário: " . $conexao->error;
}

$stmt->close();
$stmt_check->close();

header("Content-Type: application/json; charset=UTF-8");
echo json_encode($resposta);
?>