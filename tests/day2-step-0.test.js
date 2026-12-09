// Step 0 tests: catalogue.php.

describe('Étape 0 · Une première page PHP (catalogue.php)', () => {
  test('★ catalogue.php est exécuté par PHP (pas de « <?php » dans la page reçue)', async () => {
    const page = await getText('catalogue.php');
    expect(page.status).toBe(200);
    expect(page.text.includes('<?php') || page.text.includes('<?=')).toBe(false);
  });
  test('★ la page affiche une carte par Pokémon du tableau (4 au moins)', async () => {
    const doc = parseHtml((await getText('catalogue.php')).text);
    expect(doc.querySelectorAll('.card-name').length >= 4).toBe(true);
  });
  test('★ les numéros sont sur trois chiffres (#025)', async () => {
    const doc = parseHtml((await getText('catalogue.php')).text);
    const numbers = [...doc.querySelectorAll('.card-number')].map((element) => element.textContent.trim());
    expect(numbers).toContain('#025');
  });
  test("★★ l'en-tête vient de partials/header.php (include ou require)", async () => {
    const doc = parseHtml((await getText('catalogue.php')).text);
    expect(doc.querySelector('.topbar .brand-name') !== null).toBe(true);
  });
});
