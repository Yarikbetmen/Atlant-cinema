<?php
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed'], JSON_UNESCAPED_UNICODE);
    exit;
}

$conn = new mysqli('localhost', 'root', '', 'cinema_db');
if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(['error' => 'DB connection failed'], JSON_UNESCAPED_UNICODE);
    exit;
}
$conn->set_charset('utf8mb4');

$data = json_decode(file_get_contents('php://input'), true);
if (!is_array($data)) $data = [];

$movie_id = (int)($data['movie_id'] ?? 0);
$hall_name = trim((string)($data['hall_name'] ?? ''));
$start_time = trim((string)($data['start_time'] ?? ''));
$base_price = (float)($data['base_price'] ?? 0);

if ($movie_id <= 0 || $hall_name === '' || $start_time === '' || $base_price <= 0) {
    http_response_code(400);
    echo json_encode(['error' => 'Missing or invalid fields'], JSON_UNESCAPED_UNICODE);
    $conn->close();
    exit;
}

$start_time = str_replace('T', ' ', $start_time);
if (strlen($start_time) === 16) {
    $start_time .= ':00';
}

$check = $conn->prepare("SELECT id FROM movies WHERE id = ? LIMIT 1");
$check->bind_param("i", $movie_id);
$check->execute();
$res = $check->get_result();
if (!$res || $res->num_rows === 0) {
    $check->close();
    http_response_code(404);
    echo json_encode(['error' => 'Movie not found'], JSON_UNESCAPED_UNICODE);
    $conn->close();
    exit;
}
$check->close();

$stmt = $conn->prepare("INSERT INTO sessions (movie_id, hall_name, start_time, base_price) VALUES (?, ?, ?, ?)");
if (!$stmt) {
    http_response_code(500);
    echo json_encode(['error' => 'Prepare failed'], JSON_UNESCAPED_UNICODE);
    $conn->close();
    exit;
}

$stmt->bind_param("issd", $movie_id, $hall_name, $start_time, $base_price);
if ($stmt->execute()) {
    $id = $conn->insert_id;
    http_response_code(201);
    echo json_encode([
        'id' => $id,
        'movie_id' => $movie_id,
        'hall_name' => $hall_name,
        'start_time' => $start_time,
        'base_price' => $base_price,
    ], JSON_UNESCAPED_UNICODE);
} else {
    http_response_code(500);
    echo json_encode(['error' => 'Insert failed'], JSON_UNESCAPED_UNICODE);
}

$stmt->close();
$conn->close();
?>
