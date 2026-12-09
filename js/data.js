// Tuesday: the data now comes from YOUR server (api/pokemons.php).
// On Monday, this file fetched three raw files and cleaned them with toPokemon().
// Today, PHP does that work: the API sends Pokémon that are already clean.

const API_URL = 'api/';

/**
 * Calls the API and returns its JSON answer.
 * @param {string} path e.g. "pokemons.php"
 * @param {RequestInit} [options] fetch options (method, body…)
 * @returns {Promise<any>}
 */
async function fetchJson(path, options) {
  const response = await fetch(API_URL + path, options);
  const text = await response.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    // Usually a PHP error or warning printed before the JSON: open the URL to read it.
    throw new Error(`${path} n'a pas renvoyé du JSON. Ouvrez ${API_URL + path} dans le navigateur pour lire l'erreur PHP.`);
  }
  if (!response.ok && !(data && data.message)) {
    throw new Error(`${path} a répondu avec le statut ${response.status}.`);
  }
  return data;
}

/**
 * Loads the 151 clean Pokémon from the API.
 * @returns {Promise<Pokemon[]>}
 */
async function loadPokedex() {
  return fetchJson('pokemons.php');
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
