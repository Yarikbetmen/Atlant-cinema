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
$movies = $data['movies'] ?? null;

if (!is_array($movies) || count($movies) === 0) {
    http_response_code(400);
    echo json_encode(['error' => 'Missing movies array'], JSON_UNESCAPED_UNICODE);
    $conn->close();
    exit;
}

$stmt = $conn->prepare(
    "INSERT INTO movies (id, title, title_uk, description, description_uk, duration_min, age_rating, poster_url, genre)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE
       title = VALUES(title),
       title_uk = VALUES(title_uk),
       description = VALUES(description),
       description_uk = VALUES(description_uk),
       duration_min = VALUES(duration_min),
       age_rating = VALUES(age_rating),
       poster_url = VALUES(poster_url),
       genre = VALUES(genre)"
);

if (!$stmt) {
    http_response_code(500);
    echo json_encode(['error' => 'Prepare failed'], JSON_UNESCAPED_UNICODE);
    $conn->close();
    exit;
}

$inserted = 0;
$updated = 0;

foreach ($movies as $m) {
    $id = (int)($m['id'] ?? 0);
    $title = trim((string)($m['title'] ?? ''));
    $title_uk = trim((string)($m['title_uk'] ?? ''));
    $description = (string)($m['description'] ?? '');
    $description_uk = (string)($m['description_uk'] ?? '');
    $duration_min = (int)($m['duration_min'] ?? 0);
    $age_rating = trim((string)($m['age_rating'] ?? ''));
    $poster_url = trim((string)($m['poster_url'] ?? ''));
    $genre = trim((string)($m['genre'] ?? ''));

    if ($id <= 0 || $title === '' || $duration_min <= 0) {
        continue;
    }

    $stmt->bind_param("issssisss", $id, $title, $title_uk, $description, $description_uk, $duration_min, $age_rating, $poster_url, $genre);
    if ($stmt->execute()) {
        if ($stmt->affected_rows === 1) $inserted++;
        else if ($stmt->affected_rows === 2) $updated++;
    }
}

$stmt->close();
$conn->close();

echo json_encode(['message' => 'Seed completed', 'inserted' => $inserted, 'updated' => $updated], JSON_UNESCAPED_UNICODE);
?>
