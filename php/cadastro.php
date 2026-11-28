<?php
include_once("conexao.php");

//recebe post
$pnome = $_POST['firstname'];
$unome = $_POST['lastname'];
$telefone = $_POST['tel'];
$endereco = $_POST['endereco'];
$cpf = $_POST['cpf'];
$tipo = $_POST['tipo'];
$maior = $_POST['maior'];
$login = $_POST['login'];
$senha = $_POST['senha'];

// insere
$stmt = $conexao->prepare("INSERT INTO usuario(pnome_usuario, unome_usuario, telefone_usuario, endereco_usuario, cpf_usuario, tipo_usuario, maioridade, email_usuario, senha_usuario) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");

$stmt->bind_param("sssssssss", $pnome, $unome, $telefone, $endereco, $cpf, $tipo, $maior, $login, $senha);
$stmt->execute();
$stmt->close();
$conexao->close();

//retorna json
echo json_encode(["msg" => "Cadastro realizado com sucesso!", "value" => true]);
?>
