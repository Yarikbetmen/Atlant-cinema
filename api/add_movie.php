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

$title = trim((string)($_POST['title'] ?? ''));
$title_uk = trim((string)($_POST['title_uk'] ?? ''));
$description = (string)($_POST['description'] ?? '');
$description_uk = (string)($_POST['description_uk'] ?? '');
$duration_min = (int)($_POST['duration_min'] ?? 0);
$age_rating = trim((string)($_POST['age_rating'] ?? ''));
$genre = trim((string)($_POST['genre'] ?? ''));

if ($title === '' || $duration_min <= 0 || $age_rating === '' || $genre === '') {
    http_response_code(400);
    echo json_encode(['error' => 'Missing or invalid fields'], JSON_UNESCAPED_UNICODE);
    $conn->close();
    exit;
}

if (!isset($_FILES['poster']) || $_FILES['poster']['error'] !== UPLOAD_ERR_OK) {
    http_response_code(400);
    echo json_encode(['error' => 'Poster upload required'], JSON_UNESCAPED_UNICODE);
    $conn->close();
    exit;
}

$tmpName = $_FILES['poster']['tmp_name'];
$mime = mime_content_type($tmpName);
if ($mime !== 'image/jpeg' && $mime !== 'image/jpg') {
    http_response_code(400);
    echo json_encode(['error' => 'Poster must be JPG (image/jpeg)'], JSON_UNESCAPED_UNICODE);
    $conn->close();
    exit;
}

$imagesDir = __DIR__ . DIRECTORY_SEPARATOR . 'assets' . DIRECTORY_SEPARATOR . 'images';
if (!is_dir($imagesDir)) {
    http_response_code(500);
    echo json_encode(['error' => 'Images directory not found'], JSON_UNESCAPED_UNICODE);
    $conn->close();
    exit;
}

$maxN = 0;
$existing = glob($imagesDir . DIRECTORY_SEPARATOR . 'film*.jpg');
if (is_array($existing)) {
    foreach ($existing as $path) {
        if (preg_match('/film(\d+)\.jpg$/i', $path, $m)) {
            $n = (int)$m[1];
            if ($n > $maxN) $maxN = $n;
        }
    }
}
$nextN = $maxN + 1;
$fileName = 'film' . $nextN . '.jpg';
$targetPath = $imagesDir . DIRECTORY_SEPARATOR . $fileName;

if (!move_uploaded_file($tmpName, $targetPath)) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to save poster'], JSON_UNESCAPED_UNICODE);
    $conn->close();
    exit;
}

$poster_url = 'assets/images/' . $fileName;

$stmt = $conn->prepare("INSERT INTO movies (title, title_uk, description, description_uk, duration_min, age_rating, poster_url, genre) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
if (!$stmt) {
    @unlink($targetPath);
    http_response_code(500);
    echo json_encode(['error' => 'Prepare failed'], JSON_UNESCAPED_UNICODE);
    $conn->close();
    exit;
}

$stmt->bind_param("ssssisss", $title, $title_uk, $description, $description_uk, $duration_min, $age_rating, $poster_url, $genre);

if ($stmt->execute()) {
    $id = $conn->insert_id;
    http_response_code(201);
    echo json_encode([
        'id' => $id,
        'title' => $title,
        'title_uk' => $title_uk,
        'description' => $description,
        'description_uk' => $description_uk,
        'duration_min' => $duration_min,
        'age_rating' => $age_rating,
        'poster_url' => $poster_url,
        'genre' => $genre,
        'duration_minutes' => $duration_min,
        'rating' => $age_rating,
        'category' => $genre
    ], JSON_UNESCAPED_UNICODE);
} else {
    @unlink($targetPath);
    http_response_code(500);
    echo json_encode(['error' => 'Insert failed'], JSON_UNESCAPED_UNICODE);
}

$stmt->close();
$conn->close();
?>
