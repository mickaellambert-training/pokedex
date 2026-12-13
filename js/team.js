// Étape 3 : mon équipe (6 au maximum, sans doublon, avec des messages clairs).
// Niveaux : ★ facile, ★★ moyen, ★★★ difficile.

const TEAM_MAX = 6;

/** Les id des membres de l'équipe, dans l'ordre où ils ont été ajoutés. */
let team = [];

/**
 * ★
 * @param {number} id
 * @returns {boolean}
 */
function isInTeam(id) {
  // TODO ★ Consignes : page de l'étape 3, section « isInTeam ».
  return false;
}

/**
 * ★★ Ajoute un Pokémon si les règles le permettent. Pas de DOM ici : renvoie seulement le résultat.
 * @param {number} id
 * @returns {{ok: boolean, message: string}}
 */
function addToTeam(id) {
  // TODO ★★ Consignes : page de l'étape 3, section « addToTeam ».
}

/**
 * ★
 * @param {number} id
 */
function removeFromTeam(id) {
  // TODO ★ Consignes : page de l'étape 3, section « removeFromTeam ».
}

/**
 * Fourni : affiche un message sous le bouton de la fiche (caché quand il est vide).
 * @param {string} text
 */
function showDetailMessage(text) {
  const message = document.querySelector('#detail-message');
  message.textContent = text;
  message.hidden = text === '';
}

/**
 * ★★ Règle #team-toggle : « Retirer » (dans l'équipe), désactivé (équipe complète) ou « Ajouter ».
 * @param {Pokemon} pokemon
 */
function updateTeamButton(pokemon) {
  // TODO ★★ Consignes : page de l'étape 3, section « updateTeamButton ».
}

/**
 * ★★★ Construit un emplacement d'équipe rempli : <li class="slot">…</li>.
 * @param {Pokemon} pokemon
 * @returns {HTMLLIElement}
 */
function createSlot(pokemon) {
  // TODO ★★★ Consignes : page de l'étape 3, section « createSlot ».
}

/** Fourni : construit un emplacement vide. */
function createEmptySlot() {
  const slot = document.createElement('li');
  slot.className = 'slot slot-empty';
  slot.textContent = 'Emplacement libre';
  return slot;
}

/**
 * Bonus ★★★ : les types couverts et la moyenne du total des statistiques, dans #team-summary.
 * @param {Pokemon[]} members
 */
function renderSummary(members) {
  // TODO Bonus ★★★ Consignes : page de l'étape 3, section « renderSummary ».
}

/**
 * ★★ Met à jour tout ce qui dépend de l'équipe : compteurs, cartes, bouton d'enregistrement.
 * ★★★ Puis les 6 emplacements de la vue de l'équipe, avec createSlot.
 */
function renderTeam() {
  // TODO ★★ Consignes : page de l'étape 3, section « renderTeam ».
  // TODO ★★★ Consignes : page de l'étape 3, section « Les emplacements ».
}

/**
 * ★★ Le bouton Ajouter / Retirer de la fiche.
 * ★★★ Les boutons × de la vue de l'équipe.
 */
function setupTeam() {
  // TODO ★★ Consignes : page de l'étape 3, section « setupTeam ».
  // TODO ★★★ Consignes : page de l'étape 3, section « Les emplacements ».

  // Mardi, PHP traitera ce formulaire. Pour l'instant, on bloque l'envoi.
  document.querySelector('#team-form').addEventListener('submit', (event) => {
    event.preventDefault();
  });

  renderTeam();
}
