<?php
// Step 7, bonus: POST delete-team.php (the "Supprimer" button of my-teams.php) -> deletes a team.

require __DIR__ . '/src/db.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // A prepared query: the id comes from the form. Members go too (ON DELETE CASCADE).
    $statement = getDb()->prepare('DELETE FROM team WHERE id = :id');
    $statement->execute(['id' => (int) ($_POST['id'] ?? 0)]);
}

header('Location: my-teams.php' . ($_SERVER['REQUEST_METHOD'] === 'POST' ? '?deleted=1' : ''));
exit;
