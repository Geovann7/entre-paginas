<?php
include_once("conexao.php");

$retorno = [];
// prepara a query
if (isset($_POST['login']) && isset($_POST['senha'])) {
    $login = $_POST['login'];
    $senha = $_POST['senha'];

    $stmt = $conexao->prepare("SELECT pnome_usuario,unome_usuario,telefone_usuario,endereco_usuario,cpf_usuario,maioridade,email_usuario,senha_usuario,tipo_usuario FROM usuario WHERE email_usuario=? AND senha_usuario=?");
    $stmt->bind_param("ss", $login, $senha);
    $stmt->execute();

    $resultado = $stmt->get_result();

    $tabela = [];
    if ($resultado->num_rows > 0) {
        while ($linha = $resultado->fetch_assoc()) {
            $tabela[] = $linha;
        }
        session_start();
        $_SESSION['login'] = $login; // cria sessão e guarda
        $_SESSION['tipo'] = $tabela[0]['tipo_usuario']; //ta recebendo o tipo logado la na table, 0 é pq é só um array q tem na lista q é oq loga
      


        $retorno['msg'] = "Login autenticado";
        $retorno['value'] = true;
    } else {
        $retorno['msg'] = "Usuário/senha incorretos";
        $retorno['value'] = false;
    }

    $stmt->close();
} else {
}

$conexao->close();


header("Content-Type: application/json; charset=UTF-8");
echo json_encode($retorno);