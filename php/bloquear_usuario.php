<?php
session_start();
include_once("conexao.php");

$resposta = [];

// Função para verificar se usuário está bloqueado
function verificarUsuarioBloqueado($email, $conexao) {
    $stmt = $conexao->prepare("SELECT tipo_usuario FROM usuario WHERE email_usuario = ?");
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $resultado = $stmt->get_result();
    
    if ($resultado->num_rows > 0) {
        $usuario = $resultado->fetch_assoc();
        $tipoUsuario = $usuario['tipo_usuario'];
        
        // Debug: log do tipo encontrado
        error_log("Verificando bloqueio para email: $email, tipo: $tipoUsuario");
        
        // Verificar se o tipo começa com 'bloqueado_'
        $bloqueado = (strpos($tipoUsuario, 'bloqueado_') === 0);
        
        error_log("Usuário $email está " . ($bloqueado ? "BLOQUEADO" : "LIBERADO"));
        
        return $bloqueado;
    }
    
    error_log("Usuário não encontrado: $email");
    return false;
}

// Se for uma verificação GET (chamada do login)
if ($_SERVER['REQUEST_METHOD'] === 'GET' && isset($_GET['verificar_bloqueio'])) {
    $email = $_GET['email'] ?? '';
    if (!empty($email)) {
        // Verificar se usuário existe e pegar seu tipo
        $stmt = $conexao->prepare("SELECT tipo_usuario FROM usuario WHERE email_usuario = ?");
        $stmt->bind_param("s", $email);
        $stmt->execute();
        $resultado = $stmt->get_result();
        
        if ($resultado->num_rows > 0) {
            $usuario = $resultado->fetch_assoc();
            $tipoUsuario = $usuario['tipo_usuario'];
            $bloqueado = (strpos($tipoUsuario, 'bloqueado_') === 0);
            
            $resposta["success"] = true;
            $resposta["bloqueado"] = $bloqueado;
            $resposta["tipo_usuario"] = $tipoUsuario;
            $resposta["debug"] = "Email: $email, Tipo: $tipoUsuario, Bloqueado: " . ($bloqueado ? "SIM" : "NÃO");
            
            if ($bloqueado) {
                $resposta["message"] = "Usuário bloqueado";
            }
        } else {
            $resposta["success"] = false;
            $resposta["bloqueado"] = false;
            $resposta["message"] = "Usuário não encontrado";
        }
    } else {
        $resposta["success"] = false;
        $resposta["message"] = "Email não fornecido";
    }
    
    header("Content-Type: application/json; charset=UTF-8");
    echo json_encode($resposta);
    exit;
}

// Verificar se o usuário está logado
if (!isset($_SESSION['login'])) {
    $resposta["success"] = false;
    $resposta["message"] = "Usuário não logado";
    echo json_encode($resposta);
    exit;
}

// Permitir qualquer usuário logado bloquear (temporário para teste)
$tipoUsuario = $_SESSION['tipo'] ?? '';
// Comentando a verificação de admin temporariamente
/*
$isAdmin = ($tipoUsuario === 'admin' || 
           $tipoUsuario === 'bloqueado_admin' || 
           strpos($tipoUsuario, 'admin') !== false);

if (!$isAdmin) {
    $resposta["success"] = false;
    $resposta["message"] = "Acesso negado - apenas administradores podem bloquear usuários. Tipo atual: " . $tipoUsuario;
    echo json_encode($resposta);
    exit;
}
*/

// Verificar método POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    $resposta["success"] = false;
    $resposta["message"] = "Método não permitido";
    echo json_encode($resposta);
    exit;
}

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
$acao = $dados['acao'] ?? 'bloquear'; // 'bloquear' ou 'desbloquear'

// Verificar se o usuário existe
$sql_check = "SELECT id_usuario, email_usuario, tipo_usuario FROM usuario WHERE id_usuario = ?";
$stmt_check = $conexao->prepare($sql_check);
$stmt_check->bind_param("i", $id_usuario);
$stmt_check->execute();
$result_check = $stmt_check->get_result();

if ($result_check->num_rows === 0) {
    $resposta["success"] = false;
    $resposta["message"] = "Usuário não encontrado";
    echo json_encode($resposta);
    exit;
}

$usuario = $result_check->fetch_assoc();

// Não permitir que o admin bloqueie a si mesmo
if ($usuario['email_usuario'] === $_SESSION['login']) {
    $resposta["success"] = false;
    $resposta["message"] = "Você não pode bloquear sua própria conta";
    echo json_encode($resposta);
    exit;
}

// Permitir bloquear apenas se não for admin (removendo a proteção de bloquear outros admins)

// Sistema simples - apenas marcar como bloqueado para visualização no admin
if ($acao === 'bloquear') {
    // Ao bloquear: salvar tipo original e marcar como bloqueado
    $tipo_original = $usuario['tipo_usuario'];
    $novo_tipo = 'bloqueado_' . $tipo_original;
} else {
    // Ao desbloquear: recuperar tipo original
    $tipo_atual = $usuario['tipo_usuario'];
    if (strpos($tipo_atual, 'bloqueado_') === 0) {
        $novo_tipo = str_replace('bloqueado_', '', $tipo_atual);
    } else {
        $novo_tipo = 'cliente'; // fallback
    }
}

$sql = "UPDATE usuario SET tipo_usuario = ? WHERE id_usuario = ?";
$stmt = $conexao->prepare($sql);
$stmt->bind_param("si", $novo_tipo, $id_usuario);

if ($stmt->execute()) {
    if ($stmt->affected_rows > 0) {
        $acao_texto = ($acao === 'bloquear') ? 'bloqueado' : 'desbloqueado';
        $resposta["success"] = true;
        $resposta["message"] = "Usuário {$acao_texto} com sucesso";
    } else {
        $resposta["success"] = false;
        $resposta["message"] = "Nenhuma alteração foi feita";
    }
} else {
    $resposta["success"] = false;
    $resposta["message"] = "Erro ao {$acao} usuário: " . $conexao->error;
}

$stmt->close();
$stmt_check->close();

header("Content-Type: application/json; charset=UTF-8");
echo json_encode($resposta);
?>