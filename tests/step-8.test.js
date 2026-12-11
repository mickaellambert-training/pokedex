// Step 8 tests: the database in a container (api/db-info.php is provided).

describe('Étape 8 · La base en conteneur (config.php)', () => {
  test('★ la base de données tourne dans un conteneur Docker', async () => {
    const { status, body } = await callJson('api/db-info.php');
    expect(status).toBe(200);
    // In a container, the name of the machine is the short id of the container: 12 hexadecimal characters.
    expect(/^[0-9a-f]{12}$/.test(body.database.hostname)).toBe(true);
  }, { section: 'run', where: 'config.php (port 3307 et mot de passe du conteneur)', hint: 'Ouvre api/db-info.php : « hostname » doit ressembler à 3f9c2a7b1d0e. Un nom d’ordinateur à la place ? Ton application parle encore à la base de XAMPP ou MAMP : vérifie le port (3307) et le mot de passe dans config.php.' });
  test('★ la base du conteneur contient les 151 Pokémon', async () => {
    const info = await callJson('api/db-info.php');
    expect(/^[0-9a-f]{12}$/.test(info.body.database.hostname)).toBe(true);
    const { body } = await callJson('api/pokemons.php');
    expect(body).toHaveLength(151);
  }, { section: 'import', where: 'l’import de database/pokedex.sql dans le conteneur', hint: 'SQLSTATE[HY000] [1049] Unknown database ? La base est vide : refais l’import (docker exec … < database/pokedex.sql), ou attends que le conteneur ait fini de démarrer.' });
});
