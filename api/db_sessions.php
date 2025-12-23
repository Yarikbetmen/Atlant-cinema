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
          movie_id,
          hall_name,
          DATE_FORMAT(start_time, '%Y-%m-%dT%H:%i:%s') AS start_time,
          base_price
        FROM sessions
        ORDER BY start_time, id";

$result = $conn->query($sql);
if (!$result) {
    http_response_code(500);
    echo json_encode(['error' => 'Query failed'], JSON_UNESCAPED_UNICODE);
    $conn->close();
    exit;
}

$sessions = [];
while ($row = $result->fetch_assoc()) {
    $sessions[] = $row;
}

echo json_encode($sessions, JSON_UNESCAPED_UNICODE);
$conn->close();
?>
