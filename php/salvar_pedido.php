<?php
$dados = json_decode(file_get_contents("php://input"), true);

$livro = $dados["nome_livro"];
$quantidade = $dados["quantidade"];
$valor = $dados["valor_total"];
$pagamento = $dados["pagamento"];

$con = new mysqli("localhost:3306", "root", "", "projeto_final");

$sql = $con->prepare("INSERT INTO pedidos (nome_livro, quantidade, valor_total, pagamento) VALUES (?, ?, ?, ?)");
$sql->bind_param("sids", $livro, $quantidade, $valor, $pagamento);

if ($sql->execute()) {
    echo "Pedido salvo com sucesso!";
} else {
    echo "Erro ao salvar: " . $con->error;
}
?>
