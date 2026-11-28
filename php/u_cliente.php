<?php
session_start();
include_once("conexao.php");

$resposta = [];
if (!isset($_SESSION['login'])) {
    $resposta["value"] = false;
    exit;
}


$loginAntigo = $_SESSION['login'];
$firstname = $_POST['firstname'];
$lastname = $_POST['lastname'];
$telefone = $_POST['telefone'];
$endereco = $_POST['endereco'];
$cpf = $_POST['cpf'];
$maior = $_POST['maior'];
$email = $_POST['email'];
$senha = $_POST['senha'];

$stmt = $conexao->prepare("UPDATE usuario SET pnome_usuario=?, unome_usuario=?, telefone_usuario=?, endereco_usuario=?, cpf_usuario=?, maioridade=?, email_usuario=?, senha_usuario=? WHERE email_usuario=?");
$stmt->bind_param("sssssssss", $firstname, $lastname, $telefone, $endereco, $cpf, $maior, $email, $senha, $loginAntigo);

if ($stmt->execute()) {
    $_SESSION['login'] = $email; // atualiza sessão se email mudou
   $resposta = [
        "value" => true,
        "pnome" => $firstname,
        "unome" => $lastname,
        "tel" => $telefone,
        "endereco" => $endereco,
        "cpf" => $cpf,
        "maior" => $maior,
        "email" => $email,
        "senha" => $senha
    ];
} else {
    $resposta["value"] = false;
}

$stmt->close();
$conexao->close();


header("Content-Type: application/json; charset=UTF-8");
echo json_encode($resposta);