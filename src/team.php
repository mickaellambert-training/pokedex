<?php
// Step 6: the team rules, checked by the server.
// Levels: ★ easy, ★★ medium, ★★★ hard.

const TEAM_MAX = 6;

/**
 * Ids of the team stored in the session, in the order they were added.
 *
 * @return int[]
 */
function getTeam(): array
{
    return $_SESSION['team'] ?? [];
}

/**
 * ★★ Finds the French name of a Pokémon, or null if this id does not exist.
 * The id comes from the user: use a prepared query, never put it into the SQL text.
 */
function findPokemonName(PDO $db, int $id): ?string
{
    // TODO ★★ Instructions: step 6 page, section "prepared query".
    return null;
}

/**
 * ★★ Adds a Pokémon to the team if the rules allow it: it exists, it is not already in the team,
 * and the team has fewer than TEAM_MAX Pokémon. The messages are the same as on Monday.
 *
 * @return array{ok: bool, message: string}
 */
function addToTeam(PDO $db, int $id): array
{
    // TODO ★★ Instructions: step 6 page, section "addToTeam".
    return ['ok' => false, 'message' => "Étape 2 : l'ajout est à écrire dans src/team.php (fonction addToTeam)."];
}

/**
 * ★ Removes a Pokémon from the team (nothing happens if it is not in it).
 */
function removeFromTeam(int $id): void
{
    // TODO ★ Instructions: step 6 page, section "removeFromTeam".
}
