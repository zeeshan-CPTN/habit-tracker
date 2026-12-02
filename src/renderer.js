// RENDERER: everything you see and click in the window.
import './index.css';

// ---------- Data ----------
// Each habit looks like:
// { id: "abc", name: "Read", emoji: "📚", createdAt: "2026-12-01", done: ["2026-12-01", ...] }
let data = { habits: [] };

// ---------- Date helpers ----------
// Turns a Date into "YYYY-MM-DD" using the computer's local time.
const toKey = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};
const daysAgo = (n) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d;
};
const todayKey = () => toKey(new Date());

// ---------- Streaks ----------
// Current streak: days in a row up to today (or up to yesterday if today isn't done yet).
function currentStreak(habit) {
  const done = new Set(habit.done);
  let start = done.has(todayKey()) ? 0 : 1;
  let count = 0;
  while (done.has(toKey(daysAgo(start + count)))) count++;
  return count;
}

// Best streak: the longest run of days in a row, ever.
function bestStreak(habit) {
  const days = [...new Set(habit.done)].sort();
  let best = 0;
  let run = 0;
  let prev = null;
  for (const key of days) {
    const date = new Date(key + 'T00:00:00');
    if (prev && (date - prev) / 86400000 === 1) run++;
    else run = 1;
    best = Math.max(best, run);
    prev = date;
  }
  return best;
}

// ---------- Saving ----------
async function save() {
  await window.habitsAPI.save(data);
}

// ---------- Actions ----------
function addHabit(name, emoji) {
  data.habits.push({
    id: Date.now().toString(36),
    name,
    emoji: emoji || '✅',
    createdAt: todayKey(),
    done: [],
  });
  save();
  render();
}

function toggleDay(habit, key) {
  if (habit.done.includes(key)) {
    habit.done = habit.done.filter((d) => d !== key);
  } else {
    habit.done.push(key);
  }
  save();
  render();
}

function deleteHabit(id) {
  data.habits = data.habits.filter((h) => h.id !== id);
  save();
  render();
}

// ---------- Drawing the screen ----------
const list = document.getElementById('habit-list');
const emptyState = document.getElementById('empty-state');
const progressText = document.getElementById('progress-text');
const todayLabel = document.getElementById('today-label');

function render() {
  todayLabel.textContent = new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  const today = todayKey();
  const doneToday = data.habits.filter((h) => h.done.includes(today)).length;
  progressText.textContent = `${doneToday} / ${data.habits.length}`;
  emptyState.hidden = data.habits.length > 0;

  list.innerHTML = '';
  for (const habit of data.habits) {
    list.appendChild(habitCard(habit));
  }
}

function habitCard(habit) {
  const today = todayKey();
  const isDone = habit.done.includes(today);

  const card = document.createElement('article');
  card.className = 'habit' + (isDone ? ' is-done' : '');

  // Big check button for today
  const check = document.createElement('button');
  check.className = 'check';
  check.title = isDone ? 'Mark as not done' : 'Mark as done today';
  check.textContent = isDone ? '✓' : '';
  check.addEventListener('click', () => toggleDay(habit, today));

  // Name + streaks
  const info = document.createElement('div');
  info.className = 'info';
  const title = document.createElement('div');
  title.className = 'name';
  title.textContent = `${habit.emoji} ${habit.name}`;
  const stats = document.createElement('div');
  stats.className = 'muted small';
  stats.textContent = `🔥 ${currentStreak(habit)} day streak · Best: ${bestStreak(habit)}`;
  info.append(title, stats);

  // Last 7 days (oldest on the left, today on the right). Click to fix a missed day.
  const week = document.createElement('div');
  week.className = 'week';
  for (let i = 6; i >= 0; i--) {
    const date = daysAgo(i);
    const key = toKey(date);
    const dot = document.createElement('button');
    dot.className = 'day' + (habit.done.includes(key) ? ' on' : '') + (i === 0 ? ' today' : '');
    dot.textContent = date.toLocaleDateString(undefined, { weekday: 'narrow' });
    dot.title = date.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });
    dot.addEventListener('click', () => toggleDay(habit, key));
    week.appendChild(dot);
  }

  // Delete button (click twice to confirm)
  const del = document.createElement('button');
  del.className = 'delete';
  del.textContent = '🗑';
  del.title = 'Delete habit';
  del.addEventListener('click', () => {
    if (del.dataset.confirm) {
      deleteHabit(habit.id);
    } else {
      del.dataset.confirm = 'yes';
      del.textContent = 'Delete?';
      del.classList.add('confirming');
      setTimeout(() => {
        delete del.dataset.confirm;
        del.textContent = '🗑';
        del.classList.remove('confirming');
      }, 3000);
    }
  });

  card.append(check, info, week, del);
  return card;
}

// ---------- Add-habit form ----------
document.getElementById('add-form').addEventListener('submit', (event) => {
  event.preventDefault(); // stop the page from reloading
  const nameInput = document.getElementById('name-input');
  const emojiInput = document.getElementById('emoji-input');
  const name = nameInput.value.trim();
  if (!name) return;
  addHabit(name, emojiInput.value.trim());
  nameInput.value = '';
  emojiInput.value = '';
  nameInput.focus();
});

// ---------- Start ----------
async function start() {
  data = await window.habitsAPI.load();
  if (!Array.isArray(data.habits)) data = { habits: [] };
  render();
}

// Re-draw just after midnight so "today" moves to the new day.
setInterval(() => {
  if (todayLabel.dataset.key !== todayKey()) {
    todayLabel.dataset.key = todayKey();
    render();
  }
}, 60 * 1000);

start();
