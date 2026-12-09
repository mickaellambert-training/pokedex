// Step 3 tests: save-team.php, my-teams.php and the bonus delete-team.php.
// The teams they save are named "[test] …" and deleted right after (tests/cleanup.php).

async function postForm(path, fields) {
  const body = new FormData();
  for (const [key, value] of Object.entries(fields)) body.append(key, value);
  const response = await fetch(path, { method: 'POST', body });
  return { url: response.url, text: await response.text() };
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

describe("Étape 3 · Enregistrer l'équipe (save-team.php, my-teams.php)", () => {
  test('★ my-teams.php affiche la page « Mes équipes »', async () => {
    const page = await getText('my-teams.php');
    expect(page.status).toBe(200);
    expect(parseHtml(page.text).querySelector('.brand-name').textContent).toBe('Mes équipes');
  });
  test('★★ enregistrer une équipe redirige vers my-teams.php?saved=…', async () => {
    await withTestTeam(async () => {
      const result = await postForm('save-team.php', { name: '[test] Équipe de test' });
      expect(result.url.includes('my-teams.php?saved=')).toBe(true);
    });
  });
  test('★★ un nom vide est refusé (my-teams.php?error=…)', async () => {
    await withTestTeam(async () => {
      const result = await postForm('save-team.php', { name: '   ' });
      expect(result.url.includes('error=')).toBe(true);
    });
  });
  test("★★★ le nom est échappé à l'affichage (pas de faille XSS)", async () => {
    await withTestTeam(async () => {
      const result = await postForm('save-team.php', { name: '[test] <b>XSS</b>' });
      expect(result.text.includes('[test] &lt;b&gt;XSS&lt;/b&gt;')).toBe(true);
      expect(result.text.includes('<b>XSS</b>')).toBe(false);
    });
  });
  test('★★★ Bonus : supprimer une équipe (delete-team.php)', async () => {
    await withTestTeam(async () => {
      const saved = await postForm('save-team.php', { name: '[test] À supprimer' });
      const id = new URL(saved.url).searchParams.get('saved');
      const result = await postForm('delete-team.php', { id });
      expect(result.url.includes('my-teams.php')).toBe(true);
      expect(result.text.includes('[test] À supprimer')).toBe(false);
    });
  });
});
