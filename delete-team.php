<?php
// Step 7, bonus ★★★: POST delete-team.php (the "Supprimer" button of my-teams.php) -> deletes a team.

require __DIR__ . '/src/db.php';

// TODO ★★★ If the request is a POST: delete the team whose id is in $_POST['id'], with a prepared query.
//            Its members are deleted with it (ON DELETE CASCADE in database/pokedex.sql).
//            Instructions: step 7 page, section « Supprimer une équipe ».

header('Location: my-teams.php?deleted=1');
exit;
