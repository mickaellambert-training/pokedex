// Étape 2 : la liste, la recherche, le tri et la fiche détaillée.
// Niveaux : ★ facile, ★★ moyen, ★★★ difficile. Les fonctions à écrire sont rangées dans cet ordre.
// Chaque fonction a sa spécification juste au-dessus d'elle : ce qu'elle reçoit, ce qu'elle renvoie
// ou ce qu'elle fait (avec le HTML à fabriquer) et ses règles. La page de l'étape 2 dit pourquoi elle
// existe et donne des indices. Le CSS est déjà écrit : avec les bonnes balises et les bonnes classes,
// tes éléments sont stylés tout seuls.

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
 * ★ createCard : la carte d'un Pokémon, prête à être ajoutée à la liste.
 *
 * Reçoit : un Pokémon propre (le format de l'étape 1).
 *   { id: 7, number: "007", name: "Carapuce", image: "https://…/7.png", … }
 * Renvoie : un <li> qui contient sa carte.
 *   <li>
 *     <button type="button" class="card" data-id="7">
 *       <span class="card-number">#007</span>
 *       <img class="card-image" src="https://…/7.png" alt="" width="72" height="72">
 *       <span class="card-name">Carapuce</span>
 *     </button>
 *   </li>
 * Règles :
 *   - les textes se remplissent avec textContent, jamais avec innerHTML ;
 *   - l'image est décorative (le nom est écrit juste en dessous) : son alt reste vide ;
 *   - data-id contient l'identifiant du Pokémon : il dira plus tard sur quelle carte on a cliqué.
 *
 * @param {Pokemon} pokemon
 * @returns {HTMLLIElement}
 */
function createCard(pokemon) {
  // TODO ★ À toi de jouer. Pourquoi et indices : page de l'étape 2, section « createCard ».
}

/**
 * ★ renderList : affiche une liste de Pokémon, une carte par Pokémon.
 *
 * Reçoit : une liste de Pokémon propres (les 151, ou le résultat d'une recherche).
 *   [{ id: 1, name: "Bulbizarre", … }, { id: 2, name: "Herbizarre", … }]
 * Fait :
 *   - remplace tout le contenu de #pokemon-list par une carte par Pokémon (createCard) ;
 *   - si la liste est vide, écrit « Aucun Pokémon ne correspond à votre recherche. » dans #list-status ;
 *   - sinon, vide ce message.
 * Règles :
 *   - elle ne sait pas d'où viennent les Pokémon : elle affiche ce qu'on lui donne ;
 *   - les anciennes cartes disparaissent : après une recherche, il ne reste que les nouvelles.
 *
 * @param {Pokemon[]} pokemons
 */
function renderList(pokemons) {
  // TODO ★ À toi de jouer. Pourquoi et indices : page de l'étape 2, section « renderList ».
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
 * ★★ getVisiblePokemons : les Pokémon à afficher, d'après ce que l'utilisateur a demandé.
 *
 * Reçoit : rien. Elle lit allPokemons et listState, en haut de ce fichier.
 *   listState = { query: "evoli", sort: "number" }
 * Renvoie : les Pokémon dont le nom contient listState.query, triés selon listState.sort.
 *   [{ id: 133, name: "Évoli", … }]
 * Règles :
 *   - la recherche ignore les majuscules et les accents : "evoli" trouve "Évoli" (normalize est fournie) ;
 *   - une recherche vide garde les 151 Pokémon ;
 *   - listState.sort vaut "number" (tri par id) ou "name" (tri par nom, à la française) ;
 *   - allPokemons ne doit jamais changer d'ordre : trie une copie ;
 *   - elle ne touche pas au DOM (c'est ce qui la rend facile à tester dans tests.html).
 *
 * @returns {Pokemon[]}
 */
function getVisiblePokemons() {
  // TODO ★★ À toi de jouer. Pourquoi et indices : page de l'étape 2, section « getVisiblePokemons ».
  return allPokemons;
}

/** Fourni : affiche la liste selon l'état actuel. */
function refreshList() {
  renderList(getVisiblePokemons());
}

/**
 * ★★ setupList : branche les événements de la liste. main.js l'appelle une fois, au démarrage.
 *
 * Reçoit : rien.
 * Fait :
 *   - chaque lettre tapée dans #search (événement input) met à jour listState.query, puis appelle refreshList() ;
 *   - un clic sur #sort bascule listState.sort entre "number" et "name", le texte du bouton entre "#" et "A",
 *     et son aria-label entre "Trier par nom" et "Trier par numéro", puis appelle refreshList() ;
 *   - un clic sur une carte ouvre sa fiche : showDetail(id).
 * Règles :
 *   - un seul écouteur de clic pour les 151 cartes, posé sur #pokemon-list (délégation d'événements) ;
 *   - un clic entre deux cartes ne fait rien ;
 *   - l'aria-label annonce ce que fera le prochain clic (un lecteur d'écran le lit).
 * ★★★ Les flèches de la fiche (#detail-prev, #detail-next) s'écrivent ici aussi, une fois showDetail écrite :
 *   - elles affichent le Pokémon du numéro précédent ou suivant (le 006 et le 008 depuis le 007),
 *     quel que soit le tri ou la recherche ;
 *   - elles ont besoin de showDetail et de currentPokemon.
 */
function setupList() {
  // TODO ★★ À toi de jouer. Pourquoi et indices : page de l'étape 2, section « setupList ».
  // TODO ★★★ Les flèches de la fiche : voir la spécification au-dessus de cette fonction. Indices : page de l'étape 2, section « Les flèches ».
}

/**
 * ★★★ showDetail : remplit la fiche d'un Pokémon, puis l'affiche.
 *
 * Reçoit : l'identifiant d'un Pokémon, un nombre.
 *   7
 * Fait : remplit la vue #view-detail avec ce Pokémon, puis appelle showView('detail') (fournie).
 *   Les id sont déjà dans index.html :
 *   - #detail-name, #detail-number : le nom, et le numéro avec son # ("#007") ;
 *   - #detail-image : l'image, avec le nom du Pokémon en alt ;
 *   - #detail-weight, #detail-height, #detail-description : le poids, la taille et la description ;
 *   - #detail-abilities : les capacités, une par ligne, reliées par "\n" (le CSS respecte les retours à la ligne) ;
 *   - #view-detail : le type principal (types[0].key) dans l'attribut data-type, qui colore la fiche ;
 *   - #detail-types : un <li class="type-pill" data-type="water">Eau</li> par type ;
 *   - #detail-stats : une ligne par statistique, la barre fait value / 255 de la largeur :
 *       <li class="stat">
 *         <span class="stat-label">PV</span>
 *         <span class="stat-value">044</span>
 *         <span class="stat-bar"><span class="stat-fill" style="width: 17%"></span></span>
 *       </li>
 *   - #detail-prev, #detail-next : désactivés (disabled) sur le premier et sur le dernier Pokémon.
 * Règles :
 *   - garde le Pokémon affiché dans currentPokemon (les flèches en ont besoin) ;
 *   - appelle updateTeamButton(pokemon) : l'étape 3 s'en servira ;
 *   - chaque clic remplace le contenu de la fiche : rien ne reste du Pokémon d'avant.
 *
 * @param {number} id
 */
function showDetail(id) {
  // TODO ★★★ À toi de jouer. Pourquoi et indices : page de l'étape 2, section « showDetail ».
}
