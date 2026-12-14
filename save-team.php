<?php
// Étape 7 : POST save-team.php (le formulaire « Enregistrer l'équipe ») enregistre l'équipe, puis redirige.
// Niveaux : ★ facile, ★★ moyen.

require __DIR__ . '/src/db.php';
require __DIR__ . '/src/team.php';

session_start();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: index.html');
    exit;
}

$team = getTeam();

// TODO ★ À toi de jouer. Pourquoi, découpage et indices : page de l'étape 7, section « Lire et valider ».
//   - le nom de l'équipe : $_POST['name'], sans les espaces autour ;
//   - si ce nom est vide ou fait plus de 40 caractères, ou si l'équipe est vide :
//     redirige vers my-teams.php?error=1, puis arrête le script.
$name = '';

// TODO ★★ À toi de jouer. Pourquoi, découpage et indices : page de l'étape 7, section « Enregistrer ».
//   - avec des requêtes préparées : un INSERT dans team, puis un INSERT dans team_member par Pokémon
//     (team_id, pokemon_id et position, de 1 à 6) ;
//   - puis redirige vers my-teams.php?saved=<l'id de la nouvelle équipe>.
