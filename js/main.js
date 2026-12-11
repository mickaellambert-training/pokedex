// Entry point (provided): loads the data, then starts the list and the team.

/**
 * Shows one view and hides the others.
 * @param {"list" | "detail" | "team"} name
 */
function showView(name) {
  const swap = () => {
    document.querySelectorAll('.view').forEach((view) => {
      view.hidden = view.id !== `view-${name}`;
    });
    window.scrollTo(0, 0);
  };
  // Animation (see the end of css/style.css): forward to a detail or the team, back to the list.
  const current = document.querySelector('.view:not([hidden])');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || reduceMotion || !current) {
    swap();
    return;
  }
  const same = current.id === `view-${name}`;
  document.documentElement.dataset.direction = same ? 'same' : name === 'list' ? 'back' : 'forward';
  document.startViewTransition(swap);
}

document.querySelectorAll('[data-back]').forEach((button) => {
  button.addEventListener('click', () => showView('list'));
});

document.querySelector('#open-team').addEventListener('click', () => showView('team'));

async function start() {
  const status = document.querySelector('#list-status');
  try {
    allPokemons = await loadPokedex();
    console.table(allPokemons.slice(0, 5));
    status.textContent = allPokemons.length === 0
      ? "Aucun Pokémon chargé pour l'instant : c'est l'étape 1, dans js/data.js."
      : '';
  } catch (error) {
    console.error(error);
    status.textContent = 'Impossible de charger les Pokémon. Vérifiez votre connexion, puis rechargez la page.';
    status.classList.add('status-error');
    return;
  }
  setupList();
  setupTeam();
  // First display only: the cards arrive one after the other (css/style.css).
  const list = document.querySelector('#pokemon-list');
  list.classList.add('grid-enter');
  setTimeout(() => list.classList.remove('grid-enter'), 1000);
  refreshList();
  if (allPokemons.length > 0 && listElement.children.length === 0) {
    status.textContent = `${allPokemons.length} Pokémon chargés : l'étape 1 marche. Leur affichage, c'est l'étape 2, dans js/pokedex.js.`;
  }
}

start();
