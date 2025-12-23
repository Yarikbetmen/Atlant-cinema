<?php
header('Content-Type: application/json; charset=utf-8');

$conn = new mysqli('localhost', 'root', '', 'cinema_db');
if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(['error' => 'DB connection failed'], JSON_UNESCAPED_UNICODE);
    exit;
}
$conn->set_charset('utf8mb4');

$byId = [
  1 => ['title_uk'=>'Втеча з Шоушенка','description_uk'=>'Тюремна драма про надію та дружбу.'],
  2 => ['title_uk'=>'Хрещений батько','description_uk'=>"Сага про мафіозну родину та боротьбу за владу."],
  3 => ['title_uk'=>'Темний лицар','description_uk'=>'Супергеройський кримінальний трилер.'],
  4 => ['title_uk'=>'Кримінальне чтиво','description_uk'=>'Переплетені кримінальні історії.'],
  5 => ['title_uk'=>'Володар перснів: Братство персня','description_uk'=>'Початок епічної фантастичної подорожі.'],
  6 => ['title_uk'=>'Початок','description_uk'=>'Пограбування у світі снів та підсвідомості.'],
  7 => ['title_uk'=>'Форрест Ґамп','description_uk'=>'Історія життя, що охоплює десятиліття.'],
  8 => ['title_uk'=>'Матриця','description_uk'=>'Кібербойовик про реальність, яку можна зламати.'],
  9 => ['title_uk'=>'Інтерстеллар','description_uk'=>"Космічна експедиція та сімейні зв'язки."],
  10 => ['title_uk'=>'Паразити','description_uk'=>'Соціальна сатира з напругою та несподіванками.'],
  11 => ['title_uk'=>'Джокер','description_uk'=>'Історія походження трагічного коміка.'],
  12 => ['title_uk'=>'Віднесені привидами','description_uk'=>'Магічна історія дорослішання у світі духів.'],
  13 => ['title_uk'=>'Король Лев','description_uk'=>'Сімейна музична пригода в савані.'],
  14 => ['title_uk'=>'Титанік','description_uk'=>'Епічна романтична історія на борту приреченого корабля.'],
  15 => ['title_uk'=>'Гладіатор','description_uk'=>'Історія помсти, честі та видовища у Стародавньому Римі.'],
  16 => ['title_uk'=>'Назад у майбутнє','description_uk'=>'Пригода з подорожами у часі.'],
];

$stmt = $conn->prepare("UPDATE movies SET title_uk = ?, description_uk = ? WHERE id = ?");
$updated = 0;
$errors = [];
if ($stmt) {
  foreach ($byId as $id => $tr) {
    $t = $tr['title_uk'];
    $d = $tr['description_uk'];
    $i = (int)$id;
    $stmt->bind_param("ssi", $t, $d, $i);
    if ($stmt->execute()) {
      $updated += $stmt->affected_rows;
    } else {
      $errors[] = ['id' => $i, 'error' => $stmt->error];
    }
  }
  $stmt->close();
}

$stmt2 = $conn->prepare("UPDATE movies SET title_uk = ?, description_uk = ? WHERE LOWER(title) = LOWER(?)");
if ($stmt2) {
  $t = 'Воно';
  $d = 'Містичний жах про древнє зло, що повертається кожні 27 років.';
  $key = 'It';
  $stmt2->bind_param("sss", $t, $d, $key);
  if ($stmt2->execute()) $updated += $stmt2->affected_rows;

  $t = 'Робін Гуд';
  $d = 'Пригодницька історія про шляхетного розбійника та боротьбу за справедливість.';
  $key = 'Robin Hood';
  $stmt2->bind_param("sss", $t, $d, $key);
  if ($stmt2->execute()) $updated += $stmt2->affected_rows;

  $key = 'Robin hood';
  $stmt2->bind_param("sss", $t, $d, $key);
  if ($stmt2->execute()) $updated += $stmt2->affected_rows;

  $stmt2->close();
}

$conn->close();

echo json_encode(['message' => 'UA backfill completed', 'updated_rows' => $updated, 'errors' => $errors], JSON_UNESCAPED_UNICODE);
?>
