<?php
header('Content-Type: application/json; charset=utf-8');

$file = __DIR__ . '/clients.json';

// Read the current clients from the JSON file.
$clients = [];
if (file_exists($file)) {
    $content = file_get_contents($file);
    $clients = json_decode($content, true) ?? [];
}

// GET: return all clients.
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    echo json_encode($clients);
    exit;
}

// POST: add one client.
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = trim($_POST['name'] ?? '');
    $email = trim($_POST['email'] ?? '');

    if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Please enter a name and a valid email.']);
        exit;
    }

    $clients[] = [
        'id' => count($clients) + 1,
        'name' => $name,
        'email' => $email
    ];

    if (file_put_contents($file, json_encode($clients, JSON_PRETTY_PRINT)) === false) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Could not save the client.']);
        exit;
    }

    echo json_encode(['success' => true, 'message' => 'Client added successfully.']);
    exit;
}

http_response_code(405);
echo json_encode(['success' => false, 'message' => 'Method not allowed.']);
?>
