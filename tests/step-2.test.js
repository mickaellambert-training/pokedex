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
  }, { hint: 'Copie le tableau avant de trier ([...allPokemons]), puis sort() sur id.' });
  test('★★ « evoli » trouve Évoli (accents et majuscules ignorés)', () => {
    allPokemons = sampleList;
    listState.query = 'evoli';
    listState.sort = 'number';
    expect(namesOf(getVisiblePokemons())).toEqual(['Évoli']);
  }, { hint: 'Normalise les deux côtés : toLowerCase() puis normalize(\'NFD\') et retire les accents.' });
  test('★★ « CARA » trouve Carapuce', () => {
    allPokemons = sampleList;
    listState.query = 'CARA';
    listState.sort = 'number';
    expect(namesOf(getVisiblePokemons())).toEqual(['Carapuce']);
  }, { hint: 'includes() sur le nom normalisé, comme pour « evoli ».' });
  test('★★ le tri par nom suit l’ordre alphabétique français', () => {
    allPokemons = sampleList;
    listState.query = '';
    listState.sort = 'name';
    expect(namesOf(getVisiblePokemons())).toEqual(['Bulbizarre', 'Carapuce', 'Évoli']);
  }, { hint: 'sort((a, b) => a.name.localeCompare(b.name, \'fr\')).' });
  test('★★ getVisiblePokemons ne modifie pas allPokemons', () => {
    allPokemons = [...sampleList];
    listState.query = '';
    listState.sort = 'name';
    // The sorted copy first, so that the provided code (which returns allPokemons as is) does not pass.
    expect(namesOf(getVisiblePokemons())).toEqual(['Bulbizarre', 'Carapuce', 'Évoli']);
    expect(namesOf(allPokemons)).toEqual(['Évoli', 'Bulbizarre', 'Carapuce']);
  }, { hint: 'sort() trie le tableau sur place : trie une copie, jamais allPokemons.' });
  test('★★★ Bonus · « #007 » trouve Carapuce par son numéro', () => {
    allPokemons = sampleList;
    listState.query = '#007';
    listState.sort = 'number';
    expect(namesOf(getVisiblePokemons())).toEqual(['Carapuce']);
  });
});
