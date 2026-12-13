// Étape 2 : la liste, la recherche, le tri et la fiche détaillée.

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
 * Construit la carte d'un Pokémon : <li><button class="card">…</button></li>.
 * @param {Pokemon} pokemon
 * @returns {HTMLLIElement}
 */
function createCard(pokemon) {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'card';
  card.dataset.id = pokemon.id;
  card.classList.toggle('card-in-team', isInTeam(pokemon.id));

  const number = document.createElement('span');
  number.className = 'card-number';
  number.textContent = `#${pokemon.number}`;

  const image = document.createElement('img');
  image.className = 'card-image';
  image.src = pokemon.image;
  image.alt = '';
  image.width = 72;
  image.height = 72;
  image.loading = 'lazy';

  const name = document.createElement('span');
  name.className = 'card-name';
  name.textContent = pokemon.name;

  card.append(number, image, name);
  const item = document.createElement('li');
  item.append(card);
  return item;
}

/**
 * Affiche les cartes dans la grille, ou un message quand la liste est vide.
 * @param {Pokemon[]} pokemons
 */
function renderList(pokemons) {
  listElement.replaceChildren(...pokemons.map(createCard));
  listStatus.textContent = pokemons.length === 0 ? 'Aucun Pokémon ne correspond à votre recherche.' : '';
}

/**
 * En minuscules et sans accents, pour que "evoli" trouve "Évoli".
 * @param {string} text
 * @returns {string}
 */
function normalize(text) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

/**
 * Les Pokémon qui correspondent à la recherche, dans l'ordre demandé.
 * Cherche dans le nom ou le numéro ("25", "025" ou "#025").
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

/** Affiche la liste selon l'état actuel. */
function refreshList() {
  renderList(getVisiblePokemons());
}

/**
 * Remplit la fiche détaillée, puis l'affiche.
 * @param {number} id
 */
function showDetail(id) {
  const pokemon = allPokemons.find((item) => item.id === id);
  if (!pokemon) {
    return;
  }
  currentPokemon = pokemon;

  const view = document.querySelector('#view-detail');
  view.dataset.type = pokemon.types[0]?.key ?? '';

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
  // Une par ligne : le CSS garde les retours à la ligne (white-space: pre-line).
  document.querySelector('#detail-abilities').textContent = pokemon.abilities.join('\n');
  document.querySelector('#detail-description').textContent = pokemon.description;

  const stats = pokemon.stats.map((stat) => {
    const row = document.createElement('li');
    row.className = 'stat';

    const label = document.createElement('span');
    label.className = 'stat-label';
    label.textContent = stat.label;

    const value = document.createElement('span');
    value.className = 'stat-value';
    value.textContent = String(stat.value).padStart(3, '0');

    const bar = document.createElement('span');
    bar.className = 'stat-bar';
    const fill = document.createElement('span');
    fill.className = 'stat-fill';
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

/** Branche les événements de la liste et de la fiche. */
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

  // Un seul écouteur pour les 151 cartes : la délégation d'événements.
  listElement.addEventListener('click', (event) => {
    const card = event.target.closest('.card');
    if (card) {
      showDetail(Number(card.dataset.id));
    }
  });

  document.querySelector('#detail-prev').addEventListener('click', () => showDetail(currentPokemon.id - 1));
  document.querySelector('#detail-next').addEventListener('click', () => showDetail(currentPokemon.id + 1));
}
