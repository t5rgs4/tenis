// ПОМНИТ И СЧИТАЕТ.
// Здесь данные и функции, которые только считают. Страницу этот файл не трогает.

// Очередь
let queue = [];
let playing = null;
const LIMIT = 10;

function key(name) {
  return name.trim().toLowerCase().replace(/\s+/g, ' ');
}

function waitedMinutes(since) {
  return Math.floor((Date.now() - since) / 60000);
}

// Партия
let history = [];

function score() {
  return {
    a: history.filter((x) => x === 'a').length,
    b: history.filter((x) => x === 'b').length,
  };
}

function winner() {
  const s = score();
  if (s.a >= 7 && s.a - s.b >= 2) return 'a';
  if (s.b >= 7 && s.b - s.a >= 2) return 'b';
  return null;
}

function server() {
  const s = score();
  const total = s.a + s.b;
  const index = (s.a >= 6 && s.b >= 6) ? total : Math.floor(total / 2);
  return index % 2 === 0 ? 'a' : 'b';
}

// Победители
let winners = [];

function addWinner(name) {
  const k = key(name);
  const existing = winners.find((w) => key(w.name) === k);
  if (existing) {
    existing.wins += 1;
  } else {
    winners.push({ name: name.trim(), wins: 1 });
  }
  winners.sort((x, y) => y.wins - x.wins || x.name.localeCompare(y.name));
}