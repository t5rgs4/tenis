// РИСУЕТ.
// Функции, которые переносят данные на страницу. Сами ничего не решают.

function renderQueue() {
  document.getElementById('now').textContent = playing || '—';
  const list = document.getElementById('q-list');
  list.innerHTML = '';
  queue.forEach((person, index) => {
    const li = document.createElement('li');
    const pos = document.createElement('span');
    pos.className = 'pos';
    pos.textContent = (index + 1) + '.';
    const nm = document.createElement('span');
    nm.className = 'nm';
    nm.textContent = person.name;
    const wait = document.createElement('span');
    wait.className = 'wait';
    wait.textContent = 'ждёт ' + waitedMinutes(person.since) + ' мин';
    const off = document.createElement('button');
    off.className = 'ghost';
    off.textContent = 'Ушёл';
    off.dataset.key = key(person.name);
    li.append(pos, nm, wait, off);
    list.appendChild(li);
  });
}

function renderMatch() {
  const s = score();
  const w = winner();
  const serve = server();
  const valA = document.getElementById('name-a').value.trim();
  const valB = document.getElementById('name-b').value.trim();
  const nameA = valA || 'Игрок 1';
  const nameB = valB || 'Игрок 2';
  const ready = valA !== '' && valB !== '';

  document.getElementById('score-a').textContent = s.a;
  document.getElementById('score-b').textContent = s.b;
  document.getElementById('label-a').textContent = nameA + (!w && serve === 'a' ? ' • подача' : '');
  document.getElementById('label-b').textContent = nameB + (!w && serve === 'b' ? ' • подача' : '');
  document.getElementById('card-a').classList.toggle('serving', !w && serve === 'a');
  document.getElementById('card-b').classList.toggle('serving', !w && serve === 'b');

  document.querySelectorAll('[data-player]').forEach((b) => {
    b.disabled = w !== null || !ready;
  });

  if (w) {
    document.getElementById('status').textContent = 'Победил ' + (w === 'a' ? nameA : nameB);
  } else if (!ready) {
    document.getElementById('status').textContent = 'Впиши имена обоих игроков, чтобы начать';
  } else {
    document.getElementById('status').textContent = '';
  }
}

function renderWinners() {
  const list = document.getElementById('w-list');
  const empty = document.getElementById('w-empty');
  list.innerHTML = '';
  if (winners.length === 0) {
    empty.style.display = '';
    return;
  }
  empty.style.display = 'none';
  winners.forEach((w) => {
    const li = document.createElement('li');
    const nm = document.createElement('span');
    nm.className = 'nm';
    nm.textContent = w.name;
    const cnt = document.createElement('span');
    cnt.className = 'wins';
    cnt.textContent = w.wins;
    li.append(nm, cnt);
    list.appendChild(li);
  });
}

function say(text) {
  document.getElementById('q-msg').textContent = text;
}