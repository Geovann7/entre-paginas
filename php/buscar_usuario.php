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

// Verificar se foi passado o ID do usuário
if (!isset($_GET['id']) || empty($_GET['id'])) {
    $resposta["success"] = false;
    $resposta["message"] = "ID do usuário não fornecido";
    echo json_encode($resposta);
    exit;
}

$id_usuario = intval($_GET['id']);

// Buscar dados do usuário específico
$sql = "SELECT * FROM usuario WHERE id_usuario = ?";
$stmt = $conexao->prepare($sql);
$stmt->bind_param("i", $id_usuario);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    $usuario = $result->fetch_assoc();
    
    $resposta["success"] = true;
    $resposta["usuario"] = [
        "id" => $usuario["id_usuario"],
        "pnome" => $usuario["pnome_usuario"],
        "unome" => $usuario["unome_usuario"],
        "email" => $usuario["email_usuario"],
        "endereco" => $usuario["endereco_usuario"],
        "telefone" => $usuario["telefone_usuario"],
        "cpf" => $usuario["cpf_usuario"],
        "senha" => $usuario["senha_usuario"],
        "maioridade" => $usuario["maioridade"],
        "tipo" => $usuario["tipo_usuario"]
    ];
} else {
    $resposta["success"] = false;
    $resposta["message"] = "Usuário não encontrado";
}

$stmt->close();

header("Content-Type: application/json; charset=UTF-8");
echo json_encode($resposta);
?>