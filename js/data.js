// Step 1: fetch the Pokémon and turn raw data into clean objects.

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
 * Downloads a JSON file from the dataset.
 * @param {string} fileName e.g. "pokemons.json"
 * @returns {Promise<any>} the file content
 */
async function fetchJson(fileName) {
  const response = await fetch(DATA_URL + fileName);
  if (!response.ok) {
    throw new Error(`Could not load ${fileName} (status ${response.status})`);
  }
  return response.json();
}

/**
 * Three-digit number: 7 -> "007".
 * @param {number} id
 * @returns {string}
 */
function formatNumber(id) {
  return String(id).padStart(3, '0');
}

/**
 * French name among the names in every language.
 * @param {{language: string, name: string}[]} names
 * @returns {string}
 */
function getFrenchName(names) {
  const french = names.find((entry) => entry.language === 'fr');
  return french ? french.name : '';
}

/**
 * Height in meters, French format: 7 decimeters -> "0,7 m".
 * @param {number} decimeters
 * @returns {string}
 */
function formatHeight(decimeters) {
  const meters = decimeters / 10;
  return `${meters.toLocaleString('fr-FR', { minimumFractionDigits: 1 })} m`;
}

/**
 * Weight in kilograms, French format: 69 hectograms -> "6,9 kg".
 * @param {number} hectograms
 * @returns {string}
 */
function formatWeight(hectograms) {
  const kilograms = hectograms / 10;
  return `${kilograms.toLocaleString('fr-FR', { minimumFractionDigits: 1 })} kg`;
}

/**
 * Latest French description, without the original line breaks.
 * @param {{flavor_text: string, language: string, version: string}[]} entries
 * @returns {string}
 */
function getDescription(entries) {
  const frenchEntries = entries.filter((entry) => entry.language === 'fr');
  if (frenchEntries.length === 0) {
    return '';
  }
  const latest = frenchEntries.at(-1);
  return latest.flavor_text.replace(/\s+/g, ' ').trim();
}

/**
 * Turns a raw Pokémon into a clean object.
 * @param {object} raw an item of pokemons.json
 * @param {Record<string, string>} typeLabels { grass: "Plante", ... }
 * @param {Record<string, string>} abilityLabels { overgrow: "Engrais", ... }
 * @returns {Pokemon}
 */
function toPokemon(raw, typeLabels, abilityLabels) {
  return {
    id: raw.id,
    number: formatNumber(raw.id),
    name: getFrenchName(raw.names),
    types: raw.types.map((entry) => ({ key: entry.type, label: typeLabels[entry.type] })),
    height: formatHeight(raw.height),
    weight: formatWeight(raw.weight),
    abilities: raw.abilities.map((entry) => abilityLabels[entry.ability]),
    description: getDescription(raw.flavor_text_entries),
    image: raw.sprites.other['official-artwork'].front_default,
    stats: raw.stats.map((entry) => ({
      key: entry.stat,
      label: STAT_LABELS[entry.stat],
      value: entry.base_stat,
    })),
  };
}

/**
 * Turns [{ name: "grass", names: { fr: "Plante" } }, ...]
 * into { grass: "Plante", ... }.
 * @param {{name: string, names: {fr: string}}[]} list
 * @returns {Record<string, string>}
 */
function toFrenchLabels(list) {
  return Object.fromEntries(list.map((item) => [item.name, item.names.fr]));
}

/**
 * Loads the three files one after the other and returns the 151 clean Pokémon.
 * @returns {Promise<Pokemon[]>}
 */
async function loadPokedex() {
  const rawPokemons = await fetchJson('pokemons.json');
  const types = await fetchJson('types.json');
  const abilities = await fetchJson('abilities.json');
  const typeLabels = toFrenchLabels(types);
  const abilityLabels = toFrenchLabels(abilities);
  return rawPokemons.map((raw) => toPokemon(raw, typeLabels, abilityLabels));
}

/**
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
 * @property {{key: string, label: string, value: number}[]} stats
 */
