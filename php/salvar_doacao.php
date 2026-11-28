<?php
include('conexao.php');

$titulo = $_POST['titulo_livro'];
$autor = $_POST['autor_livro'];
$genero = $_POST['genero_livro'];
$estado = $_POST['estado_livro'];
$descricao = $_POST['descricao'];

$stmt = $conexao->prepare("INSERT INTO doacao (titulo_livro, autor_livro, genero_livro, estado_livro, descricao) VALUES (?,?,?,?,?)");
$stmt->bind_param("sssss", $titulo, $autor, $genero, $estado, $descricao);

if ($stmt->execute()) {
    echo "<script>
            alert('Livro salvo com sucesso!');
            window.location.href = '../home/doacao.html'; // volta pra página de doação
          </script>";
} else {
    echo "<script>
            alert('Erro ao salvar o livro. Tente novamente.');
            window.history.back(); // volta pra página anterior
          </script>";
}

$stmt->close();
$conexao->close();
?>
