// Step 3: my team (6 at most, no duplicate, clear messages).
// Levels: ★ easy, ★★ medium, ★★★ hard.

const TEAM_MAX = 6;

/** Ids of the team members, in the order they were added. */
let team = [];

/**
 * ★
 * @param {number} id
 * @returns {boolean}
 */
function isInTeam(id) {
  // TODO ★ Instructions: step 3 page, section "isInTeam".
  return false;
}

/**
 * ★★ Adds a Pokémon if the rules allow it. No DOM here: only return the result.
 * @param {number} id
 * @returns {{ok: boolean, message: string}}
 */
function addToTeam(id) {
  // TODO ★★ Instructions: step 3 page, section "addToTeam".
}

/**
 * ★
 * @param {number} id
 */
function removeFromTeam(id) {
  // TODO ★ Instructions: step 3 page, section "removeFromTeam".
}

/**
 * Provided: shows a message under the detail button (hidden when empty).
 * @param {string} text
 */
function showDetailMessage(text) {
  const message = document.querySelector('#detail-message');
  message.textContent = text;
  message.hidden = text === '';
}

/**
 * ★★ Sets #team-toggle: "Retirer" (in team), disabled (team full), or "Ajouter".
 * @param {Pokemon} pokemon
 */
function updateTeamButton(pokemon) {
  // TODO ★★ Instructions: step 3 page, section "updateTeamButton".
}

/**
 * ★★★ Builds a filled team slot: <li class="slot">…</li>.
 * @param {Pokemon} pokemon
 * @returns {HTMLLIElement}
 */
function createSlot(pokemon) {
  // TODO ★★★ Instructions: step 3 page, section "createSlot".
}

/** Provided: builds an empty slot. */
function createEmptySlot() {
  const slot = document.createElement('li');
  slot.className = 'slot slot-empty';
  slot.textContent = 'Emplacement libre';
  return slot;
}

/**
 * Bonus ★★★: covered types and average stat total, in #team-summary.
 * @param {Pokemon[]} members
 */
function renderSummary(members) {
  // TODO Bonus ★★★ Instructions: step 3 page, section "renderSummary".
}

/**
 * ★★ Updates everything that depends on the team: counters, cards, save button.
 * ★★★ Then the 6 slots of the team view, with createSlot.
 */
function renderTeam() {
  // TODO ★★ Instructions: step 3 page, section "renderTeam".
  // TODO ★★★ Instructions: step 3 page, section "Les emplacements".
}

/**
 * ★★ Add/remove button of the detail view.
 * ★★★ The × buttons of the team view.
 */
function setupTeam() {
  // TODO ★★ Instructions: step 3 page, section "setupTeam".
  // TODO ★★★ Instructions: step 3 page, section "Les emplacements".

  // On Tuesday, PHP will handle this form. For now, block the submission.
  document.querySelector('#team-form').addEventListener('submit', (event) => {
    event.preventDefault();
  });

  renderTeam();
}
