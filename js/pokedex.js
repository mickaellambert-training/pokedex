// Étape 2 : la liste, la recherche, le tri et la fiche détaillée.
// Niveaux : ★ facile, ★★ moyen, ★★★ difficile.

/** Les 151 Pokémon propres, rangés ici par main.js une fois chargés. */
let allPokemons = [];

/** Ce que l'utilisateur a demandé. */
const listState = {
  query: '',
  sort: 'number', // "number" ou "name"
};

/** Le Pokémon affiché dans la fiche détaillée. */
let currentPokemon = null;

const listElement = document.querySelector('#pokemon-list');
const listStatus = document.querySelector('#list-status');
const searchInput = document.querySelector('#search');
const sortButton = document.querySelector('#sort');

/**
 * ★ Construit la carte d'un Pokémon : <li><button class="card">…</button></li>.
 * @param {Pokemon} pokemon
 * @returns {HTMLLIElement}
 */
function createCard(pokemon) {
  // TODO ★ Consignes : page de l'étape 2, section « createCard ».
}

/**
 * ★ Affiche les cartes dans #pokemon-list, ou un message dans #list-status si la liste est vide.
 * @param {Pokemon[]} pokemons
 */
function renderList(pokemons) {
  // TODO ★ Consignes : page de l'étape 2, section « renderList ».
}

/**
 * Fourni : en minuscules et sans accents ("Évoli" -> "evoli").
 * @param {string} text
 * @returns {string}
 */
function normalize(text) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

/**
 * ★★ Les Pokémon qui correspondent à listState.query, triés selon listState.sort.
 * @returns {Pokemon[]}
 */
function getVisiblePokemons() {
  // TODO ★★ Consignes : page de l'étape 2, section « getVisiblePokemons ».
  return allPokemons;
}

/** Fourni : affiche la liste selon l'état actuel. */
function refreshList() {
  renderList(getVisiblePokemons());
}

/**
 * ★★★ Remplit la fiche détaillée, puis appelle showView('detail').
 * Garde le Pokémon dans currentPokemon et appelle updateTeamButton(pokemon) (étape 3).
 * @param {number} id
 */
function showDetail(id) {
  // TODO ★★★ Consignes : page de l'étape 2, section « showDetail ».
}

/**
 * ★★ Le champ de recherche, le bouton de tri, les clics sur les cartes (délégation d'événements).
 * ★★★ Les flèches précédent et suivant de la fiche : écris-les ici aussi, après showDetail.
 */
function setupList() {
  // TODO ★★ Consignes : page de l'étape 2, section « setupList ».
  // TODO ★★★ Consignes : page de l'étape 2, section « Les flèches ».
}
