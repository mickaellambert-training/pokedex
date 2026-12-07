// Step 2 tests: js/pokedex.js. Only the search and the sort: the cards and
// the detail view are checked on screen. Run them by opening tests.html?step=2.

const sampleList = [
  { id: 133, number: '133', name: 'Évoli' },
  { id: 1, number: '001', name: 'Bulbizarre' },
  { id: 7, number: '007', name: 'Carapuce' },
];

function namesOf(pokemons) {
  return pokemons.map((pokemon) => pokemon.name);
}

describe('Étape 2 · La recherche et le tri (js/pokedex.js)', () => {
  test('★★ sans recherche, la liste est triée par numéro', () => {
    allPokemons = sampleList;
    listState.query = '';
    listState.sort = 'number';
    expect(namesOf(getVisiblePokemons())).toEqual(['Bulbizarre', 'Carapuce', 'Évoli']);
  });
  test('★★ « evoli » trouve Évoli (accents et majuscules ignorés)', () => {
    allPokemons = sampleList;
    listState.query = 'evoli';
    listState.sort = 'number';
    expect(namesOf(getVisiblePokemons())).toEqual(['Évoli']);
  });
  test('★★ « CARA » trouve Carapuce', () => {
    allPokemons = sampleList;
    listState.query = 'CARA';
    listState.sort = 'number';
    expect(namesOf(getVisiblePokemons())).toEqual(['Carapuce']);
  });
  test('★★ le tri par nom suit l’ordre alphabétique français', () => {
    allPokemons = sampleList;
    listState.query = '';
    listState.sort = 'name';
    expect(namesOf(getVisiblePokemons())).toEqual(['Bulbizarre', 'Carapuce', 'Évoli']);
  });
  test('★★ getVisiblePokemons ne modifie pas allPokemons', () => {
    allPokemons = [...sampleList];
    listState.query = '';
    listState.sort = 'name';
    getVisiblePokemons();
    expect(namesOf(allPokemons)).toEqual(['Évoli', 'Bulbizarre', 'Carapuce']);
  });
  test('Bonus · « #007 » trouve Carapuce par son numéro', () => {
    allPokemons = sampleList;
    listState.query = '#007';
    listState.sort = 'number';
    expect(namesOf(getVisiblePokemons())).toEqual(['Carapuce']);
  });
});
