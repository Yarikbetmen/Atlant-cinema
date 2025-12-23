<?php
header('Content-Type: application/json; charset=utf-8');

$conn = new mysqli('localhost', 'root', '', 'cinema_db');
if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(['error' => 'DB connection failed'], JSON_UNESCAPED_UNICODE);
    exit;
}
$conn->set_charset('utf8mb4');

$email = 'admin@gmail.com';
$name = 'Admin';
$password = 'password';
$role = 'admin';
$pass_hash = hash('sha256', $password);
$phone = null;

$check = $conn->prepare("SELECT id FROM users WHERE email = ? LIMIT 1");
$check->bind_param("s", $email);
$check->execute();
$res = $check->get_result();
if ($res && $res->num_rows > 0) {
    $check->close();
    echo json_encode(['message' => 'Admin already exists'], JSON_UNESCAPED_UNICODE);
    $conn->close();
    exit;
}
$check->close();

$stmt = $conn->prepare("INSERT INTO users (name, email, pass_hash, phone, role) VALUES (?, ?, ?, ?, ?)");
$stmt->bind_param("sssss", $name, $email, $pass_hash, $phone, $role);

if ($stmt->execute()) {
    http_response_code(201);
    echo json_encode(['message' => 'Admin created'], JSON_UNESCAPED_UNICODE);
} else {
    if ($conn->errno === 1062) {
        http_response_code(409);
        echo json_encode(['error' => 'Email already registered'], JSON_UNESCAPED_UNICODE);
    } else {
        http_response_code(500);
        echo json_encode(['error' => 'Insert failed'], JSON_UNESCAPED_UNICODE);
    }
}

$stmt->close();
$conn->close();
?>
