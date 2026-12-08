// A tiny test runner for the browser (provided). Same words as Jest or Vitest:
// describe, test, expect. Open tests.html to run every test.

const suites = [];
let currentSuite = null;

function describe(name, define) {
  currentSuite = { name, tests: [] };
  suites.push(currentSuite);
  define();
  currentSuite = null;
}

function test(name, run) {
  currentSuite.tests.push({ name, run });
}

class AssertionError extends Error {}

function show(value) {
  if (typeof value === 'string') {
    return JSON.stringify(value);
  }
  if (value instanceof Promise) {
    return 'une promesse (il manque un await ?)';
  }
  try {
    const text = JSON.stringify(value);
    return text === undefined ? String(value) : text;
  } catch {
    return String(value);
  }
}

function sameValue(a, b) {
  return show(a) === show(b);
}

function expect(actual) {
  const fail = (message) => {
    throw new AssertionError(message);
  };
  return {
    toBe(expected) {
      if (actual !== expected) fail(`attendu ${show(expected)}, reçu ${show(actual)}`);
    },
    toEqual(expected) {
      if (!sameValue(actual, expected)) fail(`attendu ${show(expected)}, reçu ${show(actual)}`);
    },
    toHaveLength(length) {
      if (!actual || actual.length !== length) {
        fail(`attendu une longueur de ${length}, reçu ${actual ? actual.length : show(actual)}`);
      }
    },
    toContain(item) {
      if (!actual || !actual.includes(item)) fail(`attendu que ${show(actual)} contienne ${show(item)}`);
    },
    toBeTruthy() {
      if (!actual) fail(`attendu une valeur vraie, reçu ${show(actual)}`);
    },
    async toReject() {
      try {
        await actual;
      } catch {
        return;
      }
      fail('attendu une erreur, mais la promesse a réussi');
    },
  };
}

async function runSuite(suite) {
  const results = [];
  for (const { name, run } of suite.tests) {
    try {
      await run();
      results.push({ name, ok: true });
    } catch (error) {
      const message = error instanceof AssertionError
        ? error.message
        : `erreur : ${error.message}`;
      results.push({ name, ok: false, message });
    }
  }
  return results;
}

function renderSuite(suite, results) {
  const passed = results.filter((result) => result.ok).length;
  const section = document.createElement('section');
  section.className = 'suite';
  section.id = `step-${suite.name.match(/\d+/)[0]}`;
  const heading = document.createElement('h2');
  heading.textContent = `${suite.name} : ${passed}/${results.length}`;
  section.append(heading);
  const list = document.createElement('ul');
  for (const result of results) {
    const item = document.createElement('li');
    item.className = result.ok ? 'ok' : 'ko';
    const label = document.createElement('span');
    label.className = 'verdict';
    label.textContent = result.ok ? 'OK' : 'À FAIRE';
    item.append(label, ` ${result.name}`);
    if (!result.ok) {
      const detail = document.createElement('p');
      detail.textContent = result.message;
      item.append(detail);
    }
    list.append(item);
  }
  section.append(list);
  return { section, passed, total: results.length };
}

/**
 * A syntax error stops a whole file: every function in it becomes "not defined".
 * Each file is checked through one function it always defines, and the error says so plainly.
 */
function showLoadErrors() {
  const box = document.querySelector('#load-errors');
  const markers = { 'js/data.js': 'formatNumber', 'js/pokedex.js': 'createCard', 'js/team.js': 'isInTeam' };
  for (const [file, name] of Object.entries(markers)) {
    if (typeof window[name] === 'function' || typeof globalThis[name] === 'function') {
      continue;
    }
    let defined = false;
    try {
      defined = typeof eval(name) === 'function';
    } catch {
      defined = false;
    }
    if (!defined) {
      const message = document.createElement('p');
      message.className = 'load-error';
      message.textContent = `${file} n'a pas pu être lu : il contient sûrement une erreur de syntaxe (une parenthèse, une accolade ou une virgule). Toutes ses fonctions apparaissent donc « not defined » plus bas. Ouvre la console (F12) : elle donne la ligne exacte. Corrige-la, puis recharge la page.`;
      box.append(message);
    }
  }
}

async function runAll() {
  const output = document.querySelector('#results');
  const summary = document.querySelector('#summary');
  showLoadErrors();
  const filter = new URLSearchParams(location.search).get('step');
  let passed = 0;
  let total = 0;
  for (const suite of suites) {
    if (filter && !suite.name.startsWith(`Étape ${filter} `)) {
      continue;
    }
    const rendered = renderSuite(suite, await runSuite(suite));
    output.append(rendered.section);
    passed += rendered.passed;
    total += rendered.total;
  }
  summary.textContent = `${passed} test(s) réussi(s) sur ${total}.`;
  summary.className = passed === total ? 'all-ok' : '';
}

window.addEventListener('load', runAll);
