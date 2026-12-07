// Entry point (provided): loads the data, then starts the list and the team.

/**
 * Shows one view and hides the others.
 * @param {"list" | "detail" | "team"} name
 */
function showView(name) {
  document.querySelectorAll('.view').forEach((view) => {
    view.hidden = view.id !== `view-${name}`;
  });
  window.scrollTo(0, 0);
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
    status.classList.add('status--error');
    return;
  }
  setupList();
  setupTeam();
  refreshList();
  if (allPokemons.length > 0 && listElement.children.length === 0) {
    status.textContent = `${allPokemons.length} Pokémon chargés : l'étape 1 marche. Leur affichage, c'est l'étape 2, dans js/pokedex.js.`;
  }
}

start();
