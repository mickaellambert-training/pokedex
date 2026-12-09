// Step 1 tests: api/pokemons.php and src/pokemon.php.

const expectedSquirtle = {
  id: 7,
  number: '007',
  name: 'Carapuce',
  types: [{ key: 'water', label: 'Eau' }],
  height: '0,5 m',
  weight: '9,0 kg',
  abilities: ['Torrent', 'Cuvette'],
};

describe('Étape 1 · La vraie base (api/pokemons.php)', () => {
  test('★ api/pokemons.php renvoie du JSON avec le statut 200', async () => {
    const { status, body } = await callJson('api/pokemons.php');
    expect(status).toBe(200);
    expect(Array.isArray(body)).toBe(true);
  });
  test('★ il renvoie les 151 Pokémon, dans l\'ordre des numéros', async () => {
    const { body } = await callJson('api/pokemons.php');
    expect(body).toHaveLength(151);
    expect(body[0].id).toBe(1);
    expect(body[150].id).toBe(151);
  });
  test('★★ Carapuce a le nom, le numéro et les mesures attendus', async () => {
    const { body } = await callJson('api/pokemons.php');
    const squirtle = body.find((pokemon) => pokemon.id === 7);
    for (const key of ['id', 'number', 'name', 'height', 'weight']) {
      expect(squirtle[key]).toBe(expectedSquirtle[key]);
    }
  });
  test('★★ les types viennent de la jointure, avec leur libellé', async () => {
    const { body } = await callJson('api/pokemons.php');
    expect(body.find((pokemon) => pokemon.id === 7).types).toEqual(expectedSquirtle.types);
    expect(body.find((pokemon) => pokemon.id === 1).types.map((type) => type.label)).toEqual(['Plante', 'Poison']);
  });
  test('★★★ chaque Pokémon a ses 6 statistiques et ses capacités', async () => {
    const { body } = await callJson('api/pokemons.php');
    const squirtle = body.find((pokemon) => pokemon.id === 7);
    expect(squirtle.stats).toHaveLength(6);
    expect(squirtle.stats[0]).toEqual({ key: 'hp', label: 'PV', value: 44 });
    expect(squirtle.abilities).toEqual(expectedSquirtle.abilities);
  });
});
