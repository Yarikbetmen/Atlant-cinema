<?php
header('Content-Type: application/json; charset=utf-8');

$conn = new mysqli('localhost', 'root', '', 'cinema_db');
if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(['error' => 'DB connection failed'], JSON_UNESCAPED_UNICODE);
    exit;
}
$conn->set_charset('utf8mb4');

$countRes = $conn->query("SELECT COUNT(*) AS cnt FROM sessions");
if ($countRes) {
    $row = $countRes->fetch_assoc();
    $cnt = (int)($row['cnt'] ?? 0);
    if ($cnt > 0) {
        echo json_encode(['message' => 'Sessions already exist', 'inserted' => 0], JSON_UNESCAPED_UNICODE);
        $conn->close();
        exit;
    }
}

$moviesRes = $conn->query("SELECT id FROM movies ORDER BY id ASC LIMIT 16");
if (!$moviesRes) {
    http_response_code(500);
    echo json_encode(['error' => 'Movies query failed'], JSON_UNESCAPED_UNICODE);
    $conn->close();
    exit;
}
$movieIds = [];
while ($r = $moviesRes->fetch_assoc()) {
    $movieIds[] = (int)$r['id'];
}
if (count($movieIds) === 0) {
    http_response_code(400);
    echo json_encode(['error' => 'No movies to seed sessions for'], JSON_UNESCAPED_UNICODE);
    $conn->close();
    exit;
}

$halls = ['Hall A', 'Hall B', 'Hall C', 'VIP Hall', 'Family Hall'];
$basePrice = 12.50;

$baseDate = new DateTime('2025-12-23 18:00:00');

$stmt = $conn->prepare("INSERT INTO sessions (movie_id, hall_name, start_time, base_price) VALUES (?, ?, ?, ?)");
if (!$stmt) {
    http_response_code(500);
    echo json_encode(['error' => 'Prepare failed'], JSON_UNESCAPED_UNICODE);
    $conn->close();
    exit;
}

$inserted = 0;
for ($i = 0; $i < count($movieIds); $i++) {
    $movieId = $movieIds[$i];
    $hall = $halls[$i % count($halls)];

    $first = clone $baseDate;
    if ($i > 0) $first->modify("+$i day");
    $second = clone $first;
    $second->modify('+2 hours');

    $start1 = $first->format('Y-m-d H:i:s');
    $start2 = $second->format('Y-m-d H:i:s');

    $stmt->bind_param("issd", $movieId, $hall, $start1, $basePrice);
    if ($stmt->execute()) $inserted++;

    $stmt->bind_param("issd", $movieId, $hall, $start2, $basePrice);
    if ($stmt->execute()) $inserted++;
}

$stmt->close();
$conn->close();

echo json_encode(['message' => 'Seed completed', 'inserted' => $inserted], JSON_UNESCAPED_UNICODE);
?>
