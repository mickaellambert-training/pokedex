<?php
// Step 3: POST save-team.php (the "Enregistrer l'équipe" form) -> saves the team, then redirects.
// Levels: ★ easy, ★★ medium, ★★★ hard.

require __DIR__ . '/src/db.php';
require __DIR__ . '/src/team.php';

session_start();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: index.html');
    exit;
}

// TODO ★ Read the team name sent by the form ($_POST['name']), without the spaces around it.
$name = '';
$team = getTeam();

// TODO ★ If the name is empty or longer than 40 characters, or the team is empty:
//         redirect to my-teams.php?error=1 and stop. Instructions: step 3 page, section "validate".

// TODO ★★ Save the team: one INSERT into team, then one INSERT into team_member per Pokémon,
//          with prepared queries. Instructions: step 3 page, section "INSERT".

// TODO ★★★ Bonus: wrap the INSERTs in a transaction (all or nothing).

// TODO ★ Redirect to my-teams.php?saved=<the new team id>. Instructions: step 3 page, section "redirect".
