// Step 1: fetch the Pokémon and turn raw data into clean objects.
// Levels: ★ easy, ★★ medium, ★★★ hard.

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
  // TODO
}

/**
 * ★ 7 -> "007"
 * @param {number} id
 * @returns {string}
 */
function formatNumber(id) {
  // TODO
}

/**
 * ★ [{ language: "fr", name: "Bulbizarre" }, ...] -> "Bulbizarre"
 * @param {{language: string, name: string}[]} names
 * @returns {string}
 */
function getFrenchName(names) {
  // TODO
}

/**
 * ★★ 7 decimeters -> "0,7 m"
 * @param {number} decimeters
 * @returns {string}
 */
function formatHeight(decimeters) {
  // TODO
}

/**
 * ★★ 69 hectograms -> "6,9 kg"
 * @param {number} hectograms
 * @returns {string}
 */
function formatWeight(hectograms) {
  // TODO
}

/**
 * ★★ Latest French description, without the original line breaks. "" if none.
 * @param {{flavor_text: string, language: string, version: string}[]} entries
 * @returns {string}
 */
function getDescription(entries) {
  // TODO
}

/**
 * ★★★ [{ name: "grass", names: { fr: "Plante" } }, ...] -> { grass: "Plante", ... }
 * @param {{name: string, names: {fr: string}}[]} list
 * @returns {Record<string, string>}
 */
function toFrenchLabels(list) {
  // TODO
}

/**
 * ★★★ Turns a raw Pokémon into a clean one (see the Pokemon type below).
 * @param {object} raw an item of pokemons.json
 * @param {Record<string, string>} typeLabels
 * @param {Record<string, string>} abilityLabels
 * @returns {Pokemon}
 */
function toPokemon(raw, typeLabels, abilityLabels) {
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
  // TODO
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
