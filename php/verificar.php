<?php
session_start();

if (!isset($_SESSION['login'])) {
    echo json_encode([
        "logado" => false
    ]);
    exit;
}

header("Content-Type: application/json; charset=UTF-8");
echo json_encode([
    "logado" => true,
    "login" => $_SESSION['login']

]);
