<?php
$dados = json_decode(file_get_contents("php://input"), true);

$titulo = $dados["titulo"];
$autor = $dados["autor"];
$preco = $dados["preco"];

$con = new mysqli("localhost:3306", "root", "", "projeto_final");

$sql = $con->prepare("INSERT INTO ebooks (titulo, autor, preco) VALUES (?, ?, ?)");
$sql->bind_param("ssd", $titulo, $autor, $preco);

if ($sql->execute()) {
    echo json_encode(["status" => "ok"]);
} else {
    echo json_encode(["status" => "erro", "msg" => $con->error]);
}
?>
