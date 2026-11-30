// РЕАГИРУЕТ.
// Что происходит по нажатиям. В конце — первый запуск страницы.

// Очередь
document.getElementById('q-add').addEventListener('click', () => {
  const field = document.getElementById('q-name');
  const name = field.value.trim();
  say('');
  if (name === '') { say('Введи имя'); return; }
  if (name.length > 20) { say('Имя слишком длинное'); return; }
  if (queue.length >= LIMIT) { say('Мест нет: в очереди уже ' + LIMIT + ' человек'); return; }
  if (queue.some((p) => key(p.name) === key(name))) { say(name + ' уже в очереди'); return; }
  queue.push({ name: name, since: Date.now() });
  field.value = '';
  renderQueue();
});

document.getElementById('next').addEventListener('click', () => {
  if (queue.length === 0) { say('Очередь пуста'); return; }
  say('');
  playing = queue.shift().name;
  history = [];          // обнуляем счёт партии
  renderMatch();         // перерисовываем табло
  renderQueue();
});

document.getElementById('q-list').addEventListener('click', (event) => {
  const k = event.target.dataset.key;
  if (!k) return;
  queue = queue.filter((p) => key(p.name) !== k);
  say('');
  renderQueue();
});

document.getElementById('q-clear').addEventListener('click', () => {
  queue = [];
  playing = null;
  say('');
  renderQueue();
});

// Партия
document.querySelectorAll('[data-player]').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (winner()) return;
    history.push(btn.dataset.player);
    renderMatch();
  });
});

// Отмена и новая игра меняют историю очков и перерисовывают табло
function changeHistory(action) {
  if (action === 'undo' && history.length > 0) history.pop();
  if (action === 'new') {
    const w = winner();
    if (w) {
      const nameA = document.getElementById('name-a').value || 'Игрок 1';
      const nameB = document.getElementById('name-b').value || 'Игрок 2';
      addWinner(w === 'a' ? nameA : nameB);
      renderWinners();
    }
    history = [];
  }
  renderMatch();
}

document.getElementById('undo').addEventListener('click', () => changeHistory('undo'));
document.getElementById('newgame').addEventListener('click', () => changeHistory('new'));

document.getElementById('name-a').addEventListener('input', renderMatch);
document.getElementById('name-b').addEventListener('input', renderMatch);

// Тема
const themeBtn = document.getElementById('theme-toggle');

function applyTheme(dark) {
  document.body.classList.toggle('dark', dark);
  themeBtn.textContent = dark ? 'Светлая тема' : 'Тёмная тема';
  try {
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  } catch (e) {}
}

themeBtn.addEventListener('click', () => {
  applyTheme(!document.body.classList.contains('dark'));
});

// Восстановление темы при загрузке
let savedTheme = null;
try {
  savedTheme = localStorage.getItem('theme');
} catch (e) {}

applyTheme(savedTheme === 'dark');

// Первый запуск
setInterval(renderQueue, 5000);
renderMatch();
renderQueue();
renderWinners();