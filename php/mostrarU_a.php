<?php
session_start();
include_once("conexao.php");

$resposta = [];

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
$sql_check = "SELECT * FROM usuario WHERE id_usuario = ?";
$stmt_check = $conexao->prepare($sql_check);
$stmt_check->bind_param("i", $id_usuario);
$stmt_check->execute();
$result_check = $stmt_check->get_result();
$usuario = $result_check->fetch_assoc();

if ($result_check->num_rows === 0) {
    $resposta["success"] = false;
    $resposta["message"] = "Usuário não encontrado";
    echo json_encode($resposta);
    exit;
}
else{
    $resposta = [
        "success" => true,
        "pnome" => $usuario['pnome_usuario'],
        "unome" => $usuario['unome_usuario'],
        "tel" => $usuario['telefone_usuario'],
        "endereco" => $usuario['endereco_usuario'],   
        "cpf" => $usuario['cpf_usuario'],
        "maior" => $usuario['maioridade'],
        "tipo" => $usuario['tipo_usuario'],
        "email" => $usuario['email_usuario'],
        "senha" => $usuario['senha_usuario']
    ];
}



$stmt_check->close();
$conexao->close();

header("Content-Type: application/json; charset=UTF-8");
echo json_encode($resposta);
?>