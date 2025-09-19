<?php
session_start();
require_once 'login/config.php';

if (!isset($_SESSION['logged']) || !$_SESSION['logged'] || !isset($_SESSION['admin']) || $_SESSION['admin'] != 1) {
    header('Location: loginpage.php');
    exit();
}

$id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
if ($id <= 0) {
    header('Location: gerenciar-roteiros.php?message=Roteiro não encontrado.&type=danger');
    exit();
}

try {
    $stmt = $pdo->prepare('DELETE FROM roteiros WHERE id = :id');
    $stmt->execute([':id' => $id]);
    header('Location: gerenciar-roteiros.php?message=Roteiro excluído com sucesso!&type=success');
    exit();
} catch (PDOException $e) {
    header('Location: gerenciar-roteiros.php?message=Erro ao excluir roteiro.&type=danger');
    exit();
}
