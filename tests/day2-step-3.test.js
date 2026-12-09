// Step 3 tests: save-team.php and my-teams.php.
// They really save a test team in your database: you will see it in my-teams.php.

async function postForm(path, fields) {
  const body = new FormData();
  for (const [key, value] of Object.entries(fields)) body.append(key, value);
  const response = await fetch(path, { method: 'POST', body });
  return { url: response.url, text: await response.text() };
}

describe("Étape 3 · Enregistrer l'équipe (save-team.php, my-teams.php)", () => {
  test('★ my-teams.php affiche la page « Mes équipes »', async () => {
    const page = await getText('my-teams.php');
    expect(page.status).toBe(200);
    expect(parseHtml(page.text).querySelector('.brand-name').textContent).toBe('Mes équipes');
  });
  test('★★ enregistrer une équipe redirige vers my-teams.php?saved=…', async () => {
    await withEmptyTeam(async () => {
      await callJson('api/team.php', { action: 'add', id: 25 });
      const result = await postForm('save-team.php', { name: 'Équipe de test' });
      expect(result.url.includes('my-teams.php?saved=')).toBe(true);
    });
  });
  test('★★ un nom vide est refusé (my-teams.php?error=…)', async () => {
    await withEmptyTeam(async () => {
      await callJson('api/team.php', { action: 'add', id: 25 });
      const result = await postForm('save-team.php', { name: '   ' });
      expect(result.url.includes('error=')).toBe(true);
    });
  });
  test('★★★ le nom est échappé à l\'affichage (pas de faille XSS)', async () => {
    await withEmptyTeam(async () => {
      await callJson('api/team.php', { action: 'add', id: 25 });
      const result = await postForm('save-team.php', { name: '<b>Test XSS</b>' });
      expect(result.text.includes('&lt;b&gt;Test XSS&lt;/b&gt;')).toBe(true);
      expect(result.text.includes('<b>Test XSS</b>')).toBe(false);
    });
  });
});
