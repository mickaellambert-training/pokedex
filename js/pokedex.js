// Step 2: the list, search, sort, and the detail view.
// Levels: ★ easy, ★★ medium, ★★★ hard.

/** The 151 clean Pokémon, set by main.js once loaded. */
let allPokemons = [];

/** What the user asked for. */
const listState = {
  query: '',
  sort: 'number', // "number" or "name"
};

/** The Pokémon shown in the detail view. */
let currentPokemon = null;

const listElement = document.querySelector('#pokemon-list');
const listStatus = document.querySelector('#list-status');
const searchInput = document.querySelector('#search');
const sortButton = document.querySelector('#sort');

/**
 * ★ Builds the card of a Pokémon: <li><button class="card">…</button></li>.
 * @param {Pokemon} pokemon
 * @returns {HTMLLIElement}
 */
function createCard(pokemon) {
  // TODO ★ Instructions: step 2 page, section "createCard".
}

/**
 * ★ Renders the cards in #pokemon-list, or a message in #list-status if empty.
 * @param {Pokemon[]} pokemons
 */
function renderList(pokemons) {
  // TODO ★ Instructions: step 2 page, section "renderList".
}

/**
 * Provided: lowercase, no accents ("Évoli" -> "evoli").
 * @param {string} text
 * @returns {string}
 */
function normalize(text) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

/**
 * ★★ Pokémon matching listState.query, sorted by listState.sort.
 * @returns {Pokemon[]}
 */
function getVisiblePokemons() {
  // TODO ★★ Instructions: step 2 page, section "getVisiblePokemons".
  return allPokemons;
}

/** Provided: renders the list from the current state. */
function refreshList() {
  renderList(getVisiblePokemons());
}

/**
 * ★★★ Fills the detail view, then calls showView('detail').
 * Keep the Pokémon in currentPokemon and call updateTeamButton(pokemon) (step 3).
 * @param {number} id
 */
function showDetail(id) {
  // TODO ★★★ Instructions: step 2 page, section "showDetail".
}

/**
 * ★★ Search input, sort button, card clicks (event delegation).
 * ★★★ Previous and next arrows of the detail view: write them here too, after showDetail.
 */
function setupList() {
  // TODO ★★ Instructions: step 2 page, section "setupList".
  // TODO ★★★ Instructions: step 2 page, section "Les flèches".
}
