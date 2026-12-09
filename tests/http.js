// Provided: helpers for Tuesday's tests, which call your PHP files like a browser would.

/** GET a page and return its text. */
async function getText(path) {
  const response = await fetch(path, { cache: 'no-store' });
  return { status: response.status, text: await response.text(), url: response.url };
}

/** GET or POST a JSON endpoint and return its status and parsed body. */
async function callJson(path, fields) {
  const options = { cache: 'no-store' };
  if (fields) {
    options.method = 'POST';
    options.body = new FormData();
    for (const [key, value] of Object.entries(fields)) options.body.append(key, value);
  }
  const response = await fetch(path, options);
  const text = await response.text();
  try {
    return { status: response.status, body: JSON.parse(text) };
  } catch {
    throw new Error(`${path} n'a pas renvoyé du JSON. Ouvre-le dans le navigateur pour lire l'erreur PHP. Début de la réponse : ${text.slice(0, 120)}`);
  }
}

/** Parses an HTML page into a document, to look for elements in it. */
function parseHtml(text) {
  return new DOMParser().parseFromString(text, 'text/html');
}

if (location.protocol === 'file:') {
  window.addEventListener('load', () => {
    const box = document.querySelector('#load-errors');
    const message = document.createElement('p');
    message.className = 'load-error';
    message.textContent = "Ces tests appellent ton PHP : ouvre-les par le serveur, pas en double-cliquant. Adresse : http://localhost/pokedex/tests.html (XAMPP) ou http://localhost:8888/pokedex/tests.html (MAMP).";
    box.append(message);
  });
}
