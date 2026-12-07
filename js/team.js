// Step 3: my team (6 at most, no duplicate, clear messages).

const TEAM_MAX = 6;

/** Ids of the team members, in the order they were added. */
let team = [];

/**
 * @param {number} id
 * @returns {boolean} true if the Pokémon is already in the team
 */
function isInTeam(id) {
  return team.includes(id);
}

/**
 * Adds a Pokémon to the team if the rules allow it.
 * @param {number} id
 * @returns {{ok: boolean, message: string}} the result, with a message to display
 */
function addToTeam(id) {
  const pokemon = allPokemons.find((item) => item.id === id);
  if (isInTeam(id)) {
    return { ok: false, message: `${pokemon.name} est déjà dans votre équipe.` };
  }
  if (team.length >= TEAM_MAX) {
    return { ok: false, message: `Équipe complète (${TEAM_MAX}/${TEAM_MAX}) : retirez un Pokémon depuis Mon équipe.` };
  }
  team.push(id);
  return { ok: true, message: `${pokemon.name} rejoint votre équipe !` };
}

/**
 * Removes a Pokémon from the team.
 * @param {number} id
 */
function removeFromTeam(id) {
  team = team.filter((teamId) => teamId !== id);
}

/**
 * Shows a message under the detail button (hidden when empty).
 * @param {string} text
 */
function showDetailMessage(text) {
  const message = document.querySelector('#detail-message');
  message.textContent = text;
  message.hidden = text === '';
}

/**
 * Sets the detail button state: add, remove, or blocked.
 * @param {Pokemon} pokemon
 */
function updateTeamButton(pokemon) {
  const button = document.querySelector('#team-toggle');
  button.classList.remove('button--outline');
  button.disabled = false;
  showDetailMessage('');

  if (isInTeam(pokemon.id)) {
    button.textContent = "Dans l'équipe · Retirer";
    button.classList.add('button--outline');
  } else if (team.length >= TEAM_MAX) {
    button.textContent = "Ajouter à l'équipe";
    button.disabled = true;
    showDetailMessage(`Équipe complète (${TEAM_MAX}/${TEAM_MAX}) : retirez un Pokémon depuis Mon équipe.`);
  } else {
    button.textContent = "Ajouter à l'équipe";
  }
}

/**
 * Builds a filled team slot: <li class="slot">…</li>.
 * @param {Pokemon} pokemon
 * @returns {HTMLLIElement}
 */
function createSlot(pokemon) {
  const slot = document.createElement('li');
  slot.className = 'slot';

  const image = document.createElement('img');
  image.className = 'slot__image';
  image.src = pokemon.image;
  image.alt = '';
  image.width = 40;
  image.height = 40;

  const number = document.createElement('span');
  number.className = 'slot__number';
  number.textContent = `#${pokemon.number}`;

  const name = document.createElement('span');
  name.className = 'slot__name';
  name.textContent = pokemon.name;

  const type = document.createElement('span');
  type.className = 'slot__type type-pill';
  type.textContent = pokemon.types[0].label;
  type.dataset.type = pokemon.types[0].key;

  const text = document.createElement('span');
  text.className = 'slot__text';
  text.append(number, name, type);

  const remove = document.createElement('button');
  remove.type = 'button';
  remove.className = 'slot__remove';
  remove.textContent = '×';
  remove.dataset.id = pokemon.id;
  remove.setAttribute('aria-label', `Retirer ${pokemon.name} de l'équipe`);

  slot.append(image, text, remove);
  return slot;
}

/** Builds an empty slot. */
function createEmptySlot() {
  const slot = document.createElement('li');
  slot.className = 'slot slot--empty';
  slot.textContent = 'Emplacement libre';
  return slot;
}

/**
 * Bonus: team summary (covered types, average stat total).
 * @param {Pokemon[]} members
 */
function renderSummary(members) {
  const container = document.querySelector('#team-summary');
  if (members.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'summary__empty';
    empty.textContent = 'Ajoutez des Pokémon depuis leur fiche : le résumé apparaîtra ici.';
    container.replaceChildren(empty);
    return;
  }

  // Covered types without duplicates: a Map keeps the first occurrence of each type.
  const coveredTypes = new Map(members.flatMap((pokemon) => pokemon.types).map((type) => [type.key, type]));
  const list = document.createElement('ul');
  list.className = 'summary__types';
  for (const type of coveredTypes.values()) {
    const pill = document.createElement('li');
    pill.className = 'type-pill';
    pill.dataset.type = type.key;
    pill.textContent = type.label;
    list.append(pill);
  }

  const totals = members.map((pokemon) => pokemon.stats.reduce((sum, stat) => sum + stat.value, 0));
  const average = Math.round(totals.reduce((sum, total) => sum + total, 0) / totals.length);
  const line = document.createElement('p');
  line.className = 'summary__empty';
  line.innerHTML = 'Moyenne du total des statistiques : <strong></strong>';
  line.querySelector('strong').textContent = average;

  container.replaceChildren(list, line);
}

/** Updates everything that depends on the team: counters, slots, cards, save button. */
function renderTeam() {
  const members = team.map((id) => allPokemons.find((pokemon) => pokemon.id === id));

  document.querySelector('#team-count').textContent = team.length;
  document.querySelector('#team-count-badge').textContent = team.length;

  const slots = [];
  for (let index = 0; index < TEAM_MAX; index += 1) {
    slots.push(members[index] ? createSlot(members[index]) : createEmptySlot());
  }
  document.querySelector('#team-slots').replaceChildren(...slots);

  document.querySelectorAll('.card').forEach((card) => {
    card.classList.toggle('card--in-team', isInTeam(Number(card.dataset.id)));
  });

  document.querySelector('#team-form button').disabled = team.length === 0;
  renderSummary(members);
}

/** Wires the team events. */
function setupTeam() {
  document.querySelector('#team-toggle').addEventListener('click', () => {
    if (isInTeam(currentPokemon.id)) {
      removeFromTeam(currentPokemon.id);
      renderTeam();
      updateTeamButton(currentPokemon);
      return;
    }
    const result = addToTeam(currentPokemon.id);
    renderTeam();
    updateTeamButton(currentPokemon);
    showDetailMessage(result.message);
  });

  document.querySelector('#team-slots').addEventListener('click', (event) => {
    const button = event.target.closest('.slot__remove');
    if (button) {
      removeFromTeam(Number(button.dataset.id));
      renderTeam();
    }
  });

  // On Tuesday, PHP will handle this form. For now, block the submission.
  document.querySelector('#team-form').addEventListener('submit', (event) => {
    event.preventDefault();
  });

  renderTeam();
}
