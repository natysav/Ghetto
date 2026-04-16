// ── State ──
let currentSession = null;

// ── Init ──
document.addEventListener('DOMContentLoaded', () => {
  renderSessionList();
  renderSchedule();
  renderHistory();
  setupNav();
  setupSettings();

  document.getElementById('workout-date').valueAsDate = new Date();
  document.getElementById('back-to-sessions').addEventListener('click', showSessions);
  document.getElementById('workout-form').addEventListener('submit', submitWorkout);
});

// ── Navigation ──
function setupNav() {
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const viewName = btn.dataset.view;
      document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));

      if (viewName === 'sessions') {
        document.getElementById('view-sessions').classList.add('active');
      } else {
        document.getElementById(`view-${viewName}`).classList.add('active');
      }
    });
  });
}

// ── Session List ──
function renderSessionList() {
  const container = document.getElementById('session-list');
  container.innerHTML = PROGRAM.sessions.map(session => {
    const totalExercises = session.blocks.reduce((sum, b) => sum + b.exercises.length, 0);
    return `
      <div class="session-card" data-session-id="${session.id}">
        <div class="category">${session.category}</div>
        <h3>${session.name}</h3>
        <div class="exercise-count">${totalExercises} exercises &middot; ${session.blocks.length} block${session.blocks.length > 1 ? 's' : ''}</div>
      </div>
    `;
  }).join('');

  container.querySelectorAll('.session-card').forEach(card => {
    card.addEventListener('click', () => {
      const sessionId = card.dataset.sessionId;
      openSession(sessionId);
    });
  });
}

// ── Open Session for Logging ──
function openSession(sessionId) {
  currentSession = PROGRAM.sessions.find(s => s.id === sessionId);
  if (!currentSession) return;

  // Header
  const header = document.getElementById('workout-header');
  header.innerHTML = `
    <h2>${currentSession.name}</h2>
    ${currentSession.notes ? `<div class="session-notes">${currentSession.notes}</div>` : ''}
  `;

  // Reset date
  document.getElementById('workout-date').valueAsDate = new Date();
  document.getElementById('workout-notes').value = '';
  document.getElementById('workout-deload').checked = false;
  document.getElementById('submit-status').textContent = '';
  document.getElementById('submit-status').className = 'status-msg';

  // Build exercise forms
  const container = document.getElementById('workout-exercises');
  container.innerHTML = currentSession.blocks.map(block => {
    const rounds = parseInt(block.rounds) || 1;
    const maxRounds = block.rounds.includes('-') ? parseInt(block.rounds.split('-')[1]) : rounds;

    return `
      <div class="block-section">
        <div class="block-header">
          <span class="rounds-info">${block.rounds} round${maxRounds > 1 ? 's' : ''}</span>
          <span class="rest-info">${block.rest}${block.restBefore ? ' | ' + block.restBefore + ' rest before' : ''}</span>
        </div>
        ${block.exercises.map(ex => renderExerciseInputs(ex, maxRounds)).join('')}
      </div>
    `;
  }).join('');

  // Toggle notes
  container.querySelectorAll('.toggle-notes').forEach(btn => {
    btn.addEventListener('click', () => {
      const notes = btn.nextElementSibling;
      notes.classList.toggle('show');
      btn.textContent = notes.classList.contains('show') ? 'Hide notes' : 'Show notes';
    });
  });

  // Switch view
  document.getElementById('view-sessions').classList.remove('active');
  document.getElementById('view-workout').classList.add('active');
}

function renderExerciseInputs(exercise, maxRounds) {
  const inputsHtml = [];
  for (let r = 1; r <= maxRounds; r++) {
    inputsHtml.push(`
      <div class="round-input-group">
        <label>R${r}</label>
        <input type="number" name="${exercise.id}_r${r}" placeholder="${exercise.defaultReps}" min="0" step="any" inputmode="decimal">
      </div>
    `);
  }

  const metaParts = [];
  metaParts.push(exercise.repType);
  if (exercise.tempo) metaParts.push(`<span class="tempo">${exercise.tempo}</span>`);
  if (exercise.progressive) metaParts.push(`<span class="progressive">${exercise.progressive}</span>`);

  const weightHtml = exercise.weighted ? `
    <div class="weight-input">
      <label>Weight (kg)</label>
      <input type="number" name="${exercise.id}_weight" placeholder="0" min="0" step="0.5" inputmode="decimal">
    </div>
  ` : '';

  return `
    <div class="exercise-entry">
      <div class="exercise-name"><span class="code">${exercise.code}</span>${exercise.name}</div>
      <div class="exercise-meta">${metaParts.join(' &middot; ')}</div>
      <button type="button" class="toggle-notes">Show notes</button>
      <div class="exercise-notes">${exercise.notes}</div>
      <div class="round-inputs">${inputsHtml.join('')}</div>
      ${weightHtml}
    </div>
  `;
}

function showSessions() {
  document.getElementById('view-workout').classList.remove('active');
  document.getElementById('view-sessions').classList.add('active');
}

// ── Submit Workout ──
async function submitWorkout(e) {
  e.preventDefault();

  const status = document.getElementById('submit-status');
  const submitBtn = document.getElementById('submit-workout');
  const scriptUrl = localStorage.getItem('gm_script_url');

  if (!scriptUrl) {
    status.textContent = 'Please set your Google Apps Script URL in Settings first.';
    status.className = 'status-msg error';
    return;
  }

  const date = document.getElementById('workout-date').value;
  const notes = document.getElementById('workout-notes').value;
  const deload = document.getElementById('workout-deload').checked;

  // Collect all exercise data
  const exercises = [];
  currentSession.blocks.forEach(block => {
    const maxRounds = block.rounds.includes('-') ? parseInt(block.rounds.split('-')[1]) : (parseInt(block.rounds) || 1);
    block.exercises.forEach(ex => {
      const rounds = [];
      for (let r = 1; r <= maxRounds; r++) {
        const input = document.querySelector(`[name="${ex.id}_r${r}"]`);
        const val = input ? input.value : '';
        if (val !== '') rounds.push(val);
      }
      const weightInput = document.querySelector(`[name="${ex.id}_weight"]`);
      const weight = weightInput ? weightInput.value : '';

      if (rounds.length > 0) {
        exercises.push({
          code: ex.code,
          name: ex.name,
          repType: ex.repType,
          rounds: rounds,
          weight: weight,
          tempo: ex.tempo || ''
        });
      }
    });
  });

  if (exercises.length === 0) {
    status.textContent = 'Please log at least one exercise.';
    status.className = 'status-msg error';
    return;
  }

  const payload = {
    date: date,
    session: currentSession.name,
    category: currentSession.category,
    deload: deload,
    notes: notes,
    exercises: exercises
  };

  submitBtn.disabled = true;
  status.textContent = 'Saving...';
  status.className = 'status-msg loading';

  try {
    const response = await fetch(scriptUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify(payload)
    });

    // no-cors means we can't read the response, but if it doesn't throw it likely worked
    saveToLocalHistory(payload);
    status.textContent = 'Workout saved!';
    status.className = 'status-msg success';
    renderHistory();
  } catch (err) {
    status.textContent = 'Error saving. Check your Apps Script URL. ' + err.message;
    status.className = 'status-msg error';
  } finally {
    submitBtn.disabled = false;
  }
}

// ── Local History ──
function saveToLocalHistory(payload) {
  const history = JSON.parse(localStorage.getItem('gm_history') || '[]');
  history.unshift(payload);
  if (history.length > 50) history.pop();
  localStorage.setItem('gm_history', JSON.stringify(history));
}

function renderHistory() {
  const container = document.getElementById('history-list');
  const history = JSON.parse(localStorage.getItem('gm_history') || '[]');

  if (history.length === 0) {
    container.innerHTML = '<p class="muted">No workouts recorded yet. Select a session and start logging!</p>';
    return;
  }

  container.innerHTML = history.map(entry => {
    const exerciseSummary = entry.exercises.map(ex =>
      `${ex.code} ${ex.name}: ${ex.rounds.join('/')}`
      + (ex.weight ? ` @${ex.weight}kg` : '')
    ).join(', ');

    return `
      <div class="history-entry">
        <div class="date">${entry.date}${entry.deload ? '<span class="deload-badge">Deload</span>' : ''}</div>
        <div class="session-name">${entry.session}</div>
        <div class="summary">${exerciseSummary}</div>
        ${entry.notes ? `<div class="summary" style="margin-top:4px;font-style:italic">${entry.notes}</div>` : ''}
      </div>
    `;
  }).join('');
}

// ── Schedule ──
function renderSchedule() {
  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
  const shortDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const grid = document.getElementById('schedule-grid');

  grid.innerHTML = days.map((day, i) => {
    const info = PROGRAM.weeklySchedule[day];
    const isRest = info.sessions.includes('Rest');
    return `
      <div class="schedule-day${isRest ? ' rest' : ''}">
        <span class="day-name">${shortDays[i]}</span>
        <div>
          <div class="day-sessions">${info.sessions.join(' + ')}</div>
          ${info.note ? `<div class="day-note">${info.note}</div>` : ''}
        </div>
      </div>
    `;
  }).join('');
}

// ── Settings ──
function setupSettings() {
  const urlInput = document.getElementById('setting-script-url');
  const saved = localStorage.getItem('gm_script_url');
  if (saved) urlInput.value = saved;

  document.getElementById('save-settings').addEventListener('click', () => {
    const url = urlInput.value.trim();
    const status = document.getElementById('settings-status');
    if (url) {
      localStorage.setItem('gm_script_url', url);
      status.textContent = 'Settings saved!';
      status.className = 'status-msg success';
    } else {
      localStorage.removeItem('gm_script_url');
      status.textContent = 'URL cleared.';
      status.className = 'status-msg error';
    }
    setTimeout(() => { status.textContent = ''; status.className = 'status-msg'; }, 3000);
  });
}
