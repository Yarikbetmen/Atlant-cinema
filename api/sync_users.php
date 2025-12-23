<?php
require_once 'config.php';

$conn = getDBConnection();
$data = json_decode(file_get_contents('php://input'), true);
$users = $data['users'] ?? [];

$successCount = 0;
$errorCount = 0;

foreach ($users as $user) {
    $id = (int)($user['id'] ?? 0);
    $name = $conn->real_escape_string($user['name'] ?? '');
    $email = $conn->real_escape_string($user['email'] ?? '');
    $pass_hash = $conn->real_escape_string($user['password_hash'] ?? '');
    $role = $conn->real_escape_string($user['role'] ?? 'user');
    $created_at = isset($user['created_at']) ? date('Y-m-d H:i:s', strtotime($user['created_at'])) : date('Y-m-d H:i:s');

    $checkStmt = $conn->prepare("SELECT id FROM users WHERE email = ?");
    $checkStmt->bind_param("s", $email);
    $checkStmt->execute();
    $checkResult = $checkStmt->get_result();

    if ($checkResult->num_rows > 0) {
        $errorCount++;
        $checkStmt->close();
        continue;
    }
    $checkStmt->close();

    $stmt = $conn->prepare("INSERT INTO users (id, name, email, pass_hash, role, created_at) VALUES (?, ?, ?, ?, ?, ?)");
    $stmt->bind_param("isssss", $id, $name, $email, $pass_hash, $role, $created_at);

    if ($stmt->execute()) {
        $successCount++;
    } else {
        $errorCount++;
    }
    $stmt->close();
}

$conn->close();

header('Content-Type: application/json');
echo json_encode([
    'message' => "Sync completed: $successCount users added, $errorCount errors"
]);
?>
