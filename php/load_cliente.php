<?php
session_start();
include_once("conexao.php");

$resposta = [];
if (!isset($_SESSION['login'])) {
    $resposta["value"] = false;
    
}

$login = $_SESSION['login'];

$stmt = $conexao->prepare("SELECT pnome_usuario, unome_usuario, telefone_usuario, endereco_usuario, cpf_usuario, maioridade, email_usuario,senha_usuario FROM usuario WHERE email_usuario=?");
$stmt->bind_param("s", $login);
$stmt->execute();
$result = $stmt->get_result();
$usuario = $result->fetch_assoc();


$resposta = [ 
    "value" => true,
    "pnome" => $usuario['pnome_usuario'],
    "unome" => $usuario['unome_usuario'],
    "tel" => $usuario['telefone_usuario'],
    "endereco" => $usuario['endereco_usuario'],   
    "cpf" => $usuario['cpf_usuario'],
    "maior" => $usuario['maioridade'],
    "email" => $usuario['email_usuario'],
    "senha" => $usuario['senha_usuario']

];

$stmt->close();
$conexao->close();



    
header("Content-Type: application/json; charset=UTF-8");
echo json_encode($resposta);