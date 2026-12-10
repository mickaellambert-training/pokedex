// Step 6 tests: api/team.php and src/team.php.
// They use YOUR session: your team is emptied during the tests, then put back.

async function withEmptyTeam(run) {
  const saved = (await callJson('api/team.php')).body.team ?? [];
  for (const id of saved) await callJson('api/team.php', { action: 'remove', id });
  try {
    await run();
  } finally {
    const current = (await callJson('api/team.php')).body.team ?? [];
    for (const id of current) await callJson('api/team.php', { action: 'remove', id });
    for (const id of saved) await callJson('api/team.php', { action: 'add', id });
  }
}

describe("Étape 6 · L'équipe côté serveur (api/team.php)", () => {
  test('★ GET renvoie {"team": [...]}', async () => {
    const { status, body } = await callJson('api/team.php');
    expect(status).toBe(200);
    expect(Array.isArray(body.team)).toBe(true);
  }, { section: 'session', where: 'api/team.php', hint: 'Ouvre api/team.php dans le navigateur : tu dois lire {"team":[]}.' });
  test('★ ajouter Pikachu (25) le met dans l\'équipe, avec un message', async () => {
    await withEmptyTeam(async () => {
      const { status, body } = await callJson('api/team.php', { action: 'add', id: 25 });
      expect(status).toBe(200);
      expect(body.team).toEqual([25]);
      expect(body.message).toBe('Pikachu rejoint votre équipe !');
    });
  }, { section: 'add', where: 'api/team.php, puis src/team.php (findPokemonName, addToTeam)', hint: 'Dans l’ordre : session_start(), lire $_POST, findPokemonName avec une requête préparée, puis addToTeam qui ajoute l’id à $_SESSION[\'team\'].' });
  test('★★ un doublon est refusé (statut 400)', async () => {
    await withEmptyTeam(async () => {
      await callJson('api/team.php', { action: 'add', id: 25 });
      const { status, body } = await callJson('api/team.php', { action: 'add', id: 25 });
      expect(status).toBe(400);
      expect(body.team).toEqual([25]);
    });
  }, { section: 'rules', where: 'src/team.php, fonction addToTeam', hint: 'Dans addToTeam, si l\'id est déjà dans getTeam() (in_array), renvoie [\'ok\' => false, \'message\' => …] : l\'API répond alors 400 toute seule.' });
  test('★★ un 7e Pokémon est refusé', async () => {
    await withEmptyTeam(async () => {
      for (const id of [1, 4, 7, 10, 13, 16]) await callJson('api/team.php', { action: 'add', id });
      const { status, body } = await callJson('api/team.php', { action: 'add', id: 25 });
      expect(status).toBe(400);
      expect(body.team).toHaveLength(6);
    });
  }, { section: 'rules', where: 'src/team.php, fonction addToTeam', hint: 'Compare count(getTeam()) avec TEAM_MAX, avant d’ajouter.' });
  test('★ un Pokémon qui n\'existe pas (9999) est refusé (requête préparée)', async () => {
    await withEmptyTeam(async () => {
      const { status, body } = await callJson('api/team.php', { action: 'add', id: 9999 });
      expect(status).toBe(400);
      expect(body.team).toEqual([]);
      expect(body.message).toBe("Ce Pokémon n'existe pas.");
    });
  }, { section: 'pokemon-name', where: 'src/team.php, fonctions findPokemonName et addToTeam', hint: 'fetchColumn() renvoie false quand la requête préparée ne trouve rien : findPokemonName renvoie alors null, et addToTeam refuse.' });
  test('★ retirer un Pokémon le sort de l\'équipe', async () => {
    await withEmptyTeam(async () => {
      await callJson('api/team.php', { action: 'add', id: 25 });
      const { body } = await callJson('api/team.php', { action: 'remove', id: 25 });
      expect(body.team).toEqual([]);
    });
  }, { section: 'remove', where: 'src/team.php, fonction removeFromTeam', hint: 'array_filter garde les ids différents de $id ; array_values renumérote le tableau, sinon json_encode enverrait un objet.' });
});
