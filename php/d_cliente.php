<?php
session_start();
include_once("conexao.php");

$resposta = [];

// prepara a query para ser executada
if (!isset($_SESSION['login'])) {
    $resposta["value"] = false;

} else {
    $email = $_SESSION['login']; // pega o email do usuário logado

    $stmt = $conexao->prepare("DELETE FROM usuario WHERE email_usuario = ?");
    $stmt->bind_param("s", $email);

    if ($stmt->execute()) {
        $resposta["value"] = true;
        

    } else {
        $resposta["value"] = false;

    }

    $stmt->close();
    $conexao->close();
}
header("Content-Type: application/json; charset=UTF-8");
echo json_encode($resposta);
