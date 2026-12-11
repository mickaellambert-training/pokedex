// Step 1: fetch the Pokémon and turn raw data into clean objects.
// Levels: ★ easy, ★★ medium, ★★★ hard.

// If github.io is blocked on your network, use the copy in this repository instead.
// It only works through a local server (Live Server in VS Code, or python3 -m http.server),
// not with a double-click: the browser refuses fetch on file:// addresses.
// const DATA_URL = 'data/';
const DATA_URL = 'https://mickaellambert-training.github.io/pokedex-data/';

/** French stat labels, in display order. */
const STAT_LABELS = {
  hp: 'PV',
  attack: 'ATQ',
  defense: 'DÉF',
  'special-attack': 'ATQ SPÉ',
  'special-defense': 'DÉF SPÉ',
  speed: 'VIT',
};

/**
 * ★★ Downloads a JSON file from the dataset. Throws if the response is not ok.
 * @param {string} fileName e.g. "pokemons.json"
 * @returns {Promise<any>}
 */
async function fetchJson(fileName) {
  // TODO ★★ Instructions: step 1 page, section "fetchJson".
}

/**
 * ★ 7 -> "007"
 * @param {number} id
 * @returns {string}
 */
function formatNumber(id) {
  // TODO ★ Instructions: step 1 page, section "formatNumber".
}

/**
 * ★ [{ language: "fr", name: "Bulbizarre" }, ...] -> "Bulbizarre"
 * @param {{language: string, name: string}[]} names
 * @returns {string}
 */
function getFrenchName(names) {
  // TODO ★ Instructions: step 1 page, section "getFrenchName".
}

/**
 * ★★ 7 decimeters -> "0,7 m"
 * @param {number} decimeters
 * @returns {string}
 */
function formatHeight(decimeters) {
  // TODO ★★ Instructions: step 1 page, section "formatHeight".
}

/**
 * ★★ 69 hectograms -> "6,9 kg"
 * @param {number} hectograms
 * @returns {string}
 */
function formatWeight(hectograms) {
  // TODO ★★ Instructions: step 1 page, section "formatWeight".
}

/**
 * ★★ Latest French description, without the original line breaks. "" if none.
 * @param {{flavor_text: string, language: string, version: string}[]} entries
 * @returns {string}
 */
function getDescription(entries) {
  // TODO ★★ Instructions: step 1 page, section "getDescription".
}

/**
 * ★★★ [{ name: "grass", names: { fr: "Plante" } }, ...] -> { grass: "Plante", ... }
 * @param {{name: string, names: {fr: string}}[]} list
 * @returns {Record<string, string>}
 */
function toFrenchLabels(list) {
  // TODO ★★★ Instructions: step 1 page, section "toFrenchLabels".
}

/**
 * ★★★ Turns a raw Pokémon into a clean one (see the Pokemon type below).
 * @param {object} raw an item of pokemons.json
 * @param {Record<string, string>} typeLabels
 * @param {Record<string, string>} abilityLabels
 * @returns {Pokemon}
 */
function toPokemon(raw, typeLabels, abilityLabels) {
  // TODO ★★★ Instructions: step 1 page, section "toPokemon". Fill each field below.
  return {
    id: raw.id,
    number: '', // TODO
    name: '', // TODO
    types: [], // TODO
    height: '', // TODO
    weight: '', // TODO
    abilities: [], // TODO
    description: '', // TODO
    image: '', // TODO
    stats: [], // TODO
  };
}

/**
 * ★★★ Loads pokemons.json, types.json and abilities.json, returns the 151 clean Pokémon.
 * @returns {Promise<Pokemon[]>}
 */
async function loadPokedex() {
  // TODO ★★★ Instructions: step 1 page, section "loadPokedex".
  return [];
}

/**
 * A clean Pokémon, e.g.:
 * @typedef {object} Pokemon
 * @property {number} id 7
 * @property {string} number "007"
 * @property {string} name "Carapuce"
 * @property {{key: string, label: string}[]} types [{ key: "water", label: "Eau" }]
 * @property {string} height "0,5 m"
 * @property {string} weight "9,0 kg"
 * @property {string[]} abilities ["Torrent", "Cuvette"]
 * @property {string} description
 * @property {string} image official artwork URL
 * @property {{key: string, label: string, value: number}[]} stats [{ key: "hp", label: "PV", value: 44 }]
 */
