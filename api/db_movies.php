<?php
header('Content-Type: application/json; charset=utf-8');

$conn = new mysqli('localhost', 'root', '', 'cinema_db');
if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(['error' => 'DB connection failed'], JSON_UNESCAPED_UNICODE);
    exit;
}
$conn->set_charset('utf8mb4');

$sql = "SELECT
          id,
          title,
          title_uk,
          description,
          description_uk,
          duration_min,
          age_rating,
          poster_url,
          genre,
          duration_min AS duration_minutes,
          age_rating AS rating,
          genre AS category
        FROM movies
        ORDER BY id";

$result = $conn->query($sql);
if (!$result) {
    http_response_code(500);
    echo json_encode(['error' => 'Query failed'], JSON_UNESCAPED_UNICODE);
    $conn->close();
    exit;
}

$movies = [];
while ($row = $result->fetch_assoc()) {
    $movies[] = $row;
}

echo json_encode($movies, JSON_UNESCAPED_UNICODE);
$conn->close();
?>
