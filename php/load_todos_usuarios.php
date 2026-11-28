<?php
session_start();
include_once("conexao.php");

$resposta = [];

// Verificar se o usuário está logado e é administrador
if (!isset($_SESSION['login'])) {
    $resposta["success"] = false;
    $resposta["message"] = "Usuário não logado";
    echo json_encode($resposta);
    exit;
}

// Buscar todos os usuários no banco de dados
$sql = "SELECT id_usuario, pnome_usuario, unome_usuario, email_usuario, tipo_usuario FROM usuario ORDER BY pnome_usuario, unome_usuario";
$result = $conexao->query($sql);

if ($result->num_rows > 0) {
    $usuarios = [];
    while($row = $result->fetch_assoc()) {
        $usuarios[] = [
            "id" => $row["id_usuario"],
            "nome_completo" => $row["pnome_usuario"] . " " . $row["unome_usuario"],
            "email" => $row["email_usuario"],
            "tipo" => $row["tipo_usuario"]
        ];
    }
    
    $resposta["success"] = true;
    $resposta["usuarios"] = $usuarios;
} else {
    $resposta["success"] = false;
    $resposta["message"] = "Nenhum usuário encontrado";
    $resposta["usuarios"] = [];
}

header("Content-Type: application/json; charset=UTF-8");
echo json_encode($resposta);
?>