<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function respond(int $status): never
{
    http_response_code($status);
    echo json_encode(['subscribed' => $status === 200]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405);
}
if (strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0])) !== 'application/json') {
    respond(415);
}

$body = file_get_contents('php://input', false, null, 0, 2049);
if ($body === false || strlen($body) > 2048) {
    respond(400);
}
$data = json_decode($body, true);
$email = is_string($data['email'] ?? null) ? strtolower(trim($data['email'])) : '';
if (strlen($email) > 254 || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(422);
}

try {
    // Store the mailing list outside the public directory.
    $root = realpath($_SERVER['DOCUMENT_ROOT'] ?? '');
    if ($root === false || dirname($root) === $root) {
        respond(500);
    }
    $db = new PDO('sqlite:' . dirname($root) . '/khalikov-subscribers.sqlite', options: [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_TIMEOUT => 5,
    ]);
    $db->exec('CREATE TABLE IF NOT EXISTS subscribers (
        email TEXT PRIMARY KEY NOT NULL,
        subscribed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )');
    $insert = $db->prepare('INSERT INTO subscribers (email) VALUES (?) ON CONFLICT(email) DO NOTHING');
    $insert->execute([$email]);
    respond(200);
} catch (Throwable $error) {
    error_log('Newsletter storage unavailable: ' . $error->getMessage());
    respond(500);
}
