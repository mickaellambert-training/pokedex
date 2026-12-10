// Step 7 tests: save-team.php, my-teams.php and the bonus delete-team.php.
// The teams they save are named "[test] …" and deleted right after (tests/cleanup.php).

async function postForm(path, fields) {
  const body = new FormData();
  for (const [key, value] of Object.entries(fields)) body.append(key, value);
  const response = await fetch(path, { method: 'POST', body });
  // The address after the redirects, without "http://localhost/…/" (easier to read in the dashboard).
  const url = response.url.slice(new URL('.', location.href).href.length);
  return { url, text: await response.text() };
}

/** Runs a test with Pikachu alone in the team, then deletes the test teams. */
async function withTestTeam(run) {
  await withEmptyTeam(async () => {
    try {
      await callJson('api/team.php', { action: 'add', id: 25 });
      await run();
    } finally {
      await fetch('tests/cleanup.php', { method: 'POST' });
    }
  });
}

describe("Étape 7 · Enregistrer l'équipe (save-team.php, my-teams.php)", () => {
  test('★ my-teams.php affiche la page « Mes équipes »', async () => {
    const page = await getText('my-teams.php');
    expect(page.status).toBe(200);
    expect(parseHtml(page.text).querySelector('.brand-name').textContent).toBe('Mes équipes');
  });
  test('★★ enregistrer une équipe redirige vers my-teams.php?saved=…', async () => {
    await withTestTeam(async () => {
      const result = await postForm('save-team.php', { name: '[test] Équipe de test' });
      expect(result.url).toContain('my-teams.php?saved=');
    });
  }, { where: 'save-team.php', hint: "Après les INSERT, header('Location: my-teams.php?saved=' . $teamId) puis exit." });
  test('★★ un nom vide est refusé (my-teams.php?error=…)', async () => {
    await withTestTeam(async () => {
      const result = await postForm('save-team.php', { name: '   ' });
      expect(result.url).toContain('error=');
    });
  }, { where: 'save-team.php', hint: 'trim() le nom avant de vérifier qu\'il est vide.' });
  test("★★★ le nom est échappé à l'affichage (pas de faille XSS)", async () => {
    await withTestTeam(async () => {
      const result = await postForm('save-team.php', { name: '[test] <b>XSS</b>' });
      expect(result.text).toContain('[test] &lt;b&gt;XSS&lt;/b&gt;');
      expect(result.text).not.toContain('<b>XSS</b>');
    });
  }, { hint: 'htmlspecialchars() sur le nom, au moment de l\'afficher dans my-teams.php.', where: 'my-teams.php', section: 'xss' });
  test('★★★ Bonus : supprimer une équipe (delete-team.php)', async () => {
    await withTestTeam(async () => {
      const saved = await postForm('save-team.php', { name: '[test] À supprimer' });
      // The team must be saved first, otherwise there is nothing to delete.
      expect(saved.url).toContain('my-teams.php?saved=');
      expect(saved.text).toContain('[test] À supprimer');
      const id = new URL(saved.url, location.href).searchParams.get('saved');
      const result = await postForm('delete-team.php', { id });
      expect(result.url).toContain('my-teams.php');
      expect(result.text).not.toContain('[test] À supprimer');
    });
  }, { hint: 'DELETE FROM team WHERE id = ? en requête préparée ; les membres partent avec (ON DELETE CASCADE).', where: 'delete-team.php', section: 'bonus' });
});
