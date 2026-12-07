// Step 2: the list, search, sort, and the detail view.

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
 * Builds the card of a Pokémon: <li><button class="card">…</button></li>.
 * @param {Pokemon} pokemon
 * @returns {HTMLLIElement}
 */
function createCard(pokemon) {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'card';
  card.dataset.id = pokemon.id;
  card.classList.toggle('card--in-team', isInTeam(pokemon.id));

  const number = document.createElement('span');
  number.className = 'card__number';
  number.textContent = `#${pokemon.number}`;

  const image = document.createElement('img');
  image.className = 'card__image';
  image.src = pokemon.image;
  image.alt = '';
  image.width = 72;
  image.height = 72;
  image.loading = 'lazy';

  const name = document.createElement('span');
  name.className = 'card__name';
  name.textContent = pokemon.name;

  card.append(number, image, name);
  const item = document.createElement('li');
  item.append(card);
  return item;
}

/**
 * Renders the cards in the grid, or a message when the list is empty.
 * @param {Pokemon[]} pokemons
 */
function renderList(pokemons) {
  listElement.replaceChildren(...pokemons.map(createCard));
  listStatus.textContent = pokemons.length === 0 ? 'Aucun Pokémon ne correspond à votre recherche.' : '';
}

/**
 * Lowercase, no accents, so that "evoli" matches "Évoli".
 * @param {string} text
 * @returns {string}
 */
function normalize(text) {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

/**
 * Pokémon matching the search, in the requested order.
 * Matches the name or the number ("25", "025" or "#025").
 * @returns {Pokemon[]}
 */
function getVisiblePokemons() {
  const query = normalize(listState.query.trim()).replace(/^#/, '');
  const filtered = allPokemons.filter((pokemon) => {
    if (query === '') {
      return true;
    }
    return normalize(pokemon.name).includes(query) || pokemon.number.includes(query.padStart(3, '0'));
  });
  const sorted = [...filtered];
  if (listState.sort === 'name') {
    sorted.sort((a, b) => a.name.localeCompare(b.name, 'fr'));
  } else {
    sorted.sort((a, b) => a.id - b.id);
  }
  return sorted;
}

/** Renders the list from the current state. */
function refreshList() {
  renderList(getVisiblePokemons());
}

/**
 * Fills the detail view, then shows it.
 * @param {number} id
 */
function showDetail(id) {
  const pokemon = allPokemons.find((item) => item.id === id);
  if (!pokemon) {
    return;
  }
  currentPokemon = pokemon;

  const view = document.querySelector('#view-detail');
  view.dataset.type = pokemon.types[0].key;

  document.querySelector('#detail-name').textContent = pokemon.name;
  document.querySelector('#detail-number').textContent = `#${pokemon.number}`;
  const image = document.querySelector('#detail-image');
  image.src = pokemon.image;
  image.alt = pokemon.name;

  const types = pokemon.types.map((type) => {
    const item = document.createElement('li');
    item.className = 'type-pill';
    item.dataset.type = type.key;
    item.textContent = type.label;
    return item;
  });
  document.querySelector('#detail-types').replaceChildren(...types);

  document.querySelector('#detail-weight').textContent = pokemon.weight;
  document.querySelector('#detail-height').textContent = pokemon.height;
  document.querySelector('#detail-abilities').replaceChildren(
    ...pokemon.abilities.flatMap((ability, index) => (index === 0 ? [ability] : [document.createElement('br'), ability])),
  );
  document.querySelector('#detail-description').textContent = pokemon.description;

  const stats = pokemon.stats.map((stat) => {
    const row = document.createElement('li');
    row.className = 'stat';

    const label = document.createElement('span');
    label.className = 'stat__label';
    label.textContent = stat.label;

    const value = document.createElement('span');
    value.className = 'stat__value';
    value.textContent = String(stat.value).padStart(3, '0');

    const bar = document.createElement('span');
    bar.className = 'stat__bar';
    const fill = document.createElement('span');
    fill.className = 'stat__fill';
    fill.style.width = `${Math.round((stat.value / 255) * 100)}%`;
    bar.append(fill);

    row.append(label, value, bar);
    return row;
  });
  document.querySelector('#detail-stats').replaceChildren(...stats);

  document.querySelector('#detail-prev').disabled = pokemon.id === 1;
  document.querySelector('#detail-next').disabled = pokemon.id === allPokemons.length;

  updateTeamButton(pokemon);
  showView('detail');
}

/** Wires the list and detail view events. */
function setupList() {
  searchInput.addEventListener('input', () => {
    listState.query = searchInput.value;
    refreshList();
  });

  sortButton.addEventListener('click', () => {
    listState.sort = listState.sort === 'number' ? 'name' : 'number';
    sortButton.textContent = listState.sort === 'number' ? '#' : 'A';
    sortButton.setAttribute('aria-label', listState.sort === 'number' ? 'Trier par nom' : 'Trier par numéro');
    refreshList();
  });

  // One listener for the 151 cards: event delegation.
  listElement.addEventListener('click', (event) => {
    const card = event.target.closest('.card');
    if (card) {
      showDetail(Number(card.dataset.id));
    }
  });

  document.querySelector('#detail-prev').addEventListener('click', () => showDetail(currentPokemon.id - 1));
  document.querySelector('#detail-next').addEventListener('click', () => showDetail(currentPokemon.id + 1));
}
