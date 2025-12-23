<?php
header('Content-Type: application/json; charset=utf-8');

$conn = new mysqli('localhost', 'root', '', 'cinema_db');
if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(['error' => 'DB connection failed'], JSON_UNESCAPED_UNICODE);
    exit;
}

$data = json_decode(file_get_contents('php://input'), true);

$name = $data['name'] ?? '';
$email = $data['email'] ?? '';
$password = $data['password'] ?? '';
$phone = $data['phone'] ?? '';

if (!$name || !$email || !$password || !$phone) {
    http_response_code(400);
    echo json_encode(['error' => 'Missing fields'], JSON_UNESCAPED_UNICODE);
    exit;
}

$name = trim($name);
$email = trim($email);
$phone = trim($phone);

$check = $conn->prepare("SELECT id FROM users WHERE email = ? LIMIT 1");
$check->bind_param("s", $email);
$check->execute();
$checkRes = $check->get_result();
if ($checkRes && $checkRes->num_rows > 0) {
    $check->close();
    http_response_code(409);
    echo json_encode(['error' => 'Email already registered'], JSON_UNESCAPED_UNICODE);
    $conn->close();
    exit;
}
$check->close();

$pass_hash = hash('sha256', $password);
$role = 'user';

$stmt = $conn->prepare(
  "INSERT INTO users (name, email, pass_hash, phone, role)
   VALUES (?, ?, ?, ?, ?)"
);
$stmt->bind_param("sssss", $name, $email, $pass_hash, $phone, $role);

if ($stmt->execute()) {
    http_response_code(201);
    echo json_encode(['message' => 'User registered'], JSON_UNESCAPED_UNICODE);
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
