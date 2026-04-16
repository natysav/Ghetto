// ── Supabase Client ──
const sb = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

let currentUser = null;
let currentSessionId = null;
let previousView = 'today';

// ── Init ──
document.addEventListener('DOMContentLoaded', async () => {
  setupAuth();
  setupNav();
  document.getElementById('back-btn').addEventListener('click', goBack);
  document.getElementById('back-history').addEventListener('click', () => showView('history'));
  document.getElementById('save-workout').addEventListener('click', saveWorkout);
  document.getElementById('logout-btn').addEventListener('click', logout);

  // Check existing session
  const { data: { session } } = await sb.auth.getSession();
  if (session) {
    currentUser = session.user;
    showApp();
  }
});

// ── Auth ──
function setupAuth() {
  let isSignUp = false;
  const form = document.getElementById('auth-form');
  const toggleBtn = document.getElementById('auth-toggle');
  const submitBtn = document.getElementById('auth-submit');
  const status = document.getElementById('auth-status');

  toggleBtn.addEventListener('click', () => {
    isSignUp = !isSignUp;
    submitBtn.textContent = isSignUp ? 'Sign Up' : 'Sign In';
    toggleBtn.textContent = isSignUp
      ? 'Already have an account? Sign In'
      : "Don't have an account? Sign Up";
    status.textContent = '';
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('auth-email').value.trim();
    const password = document.getElementById('auth-password').value;
    status.textContent = isSignUp ? 'Creating account...' : 'Signing in...';
    status.className = 'status-msg loading';

    const { data, error } = isSignUp
      ? await sb.auth.signUp({ email, password })
      : await sb.auth.signInWithPassword({ email, password });

    if (error) {
      status.textContent = error.message;
      status.className = 'status-msg error';
      return;
    }

    if (isSignUp && data.user && !data.session) {
      status.textContent = 'Check your email to confirm your account.';
      status.className = 'status-msg success';
      return;
    }

    currentUser = data.user;
    showApp();
  });
}

async function logout() {
  await sb.auth.signOut();
  currentUser = null;
  document.getElementById('main-app').classList.add('hidden');
  document.getElementById('view-auth').classList.add('active');
}

function showApp() {
  document.getElementById('view-auth').classList.remove('active');
  document.getElementById('main-app').classList.remove('hidden');
  document.getElementById('today-date').textContent = new Date().toLocaleDateString('en-GB', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });
  renderSessionList('today-session-list');
  renderSessionList('all-session-list');
  loadHistory();
}

// ── Navigation ──
function setupNav() {
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const viewName = btn.dataset.view;
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      showView(viewName);
      if (viewName === 'history') loadHistory();
    });
  });
}

function showView(name) {
  const mainViews = ['today', 'sessions', 'workout', 'history', 'detail'];
  mainViews.forEach(v => document.getElementById(`view-${v}`).classList.remove('active'));
  document.getElementById(`view-${name}`).classList.add('active');
}

function goBack() {
  showView(previousView);
}

// ── Session List ──
function renderSessionList(containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = PROGRAM.sessions.map(session => {
    const totalEx = session.blocks.reduce((sum, b) => sum + b.exercises.length, 0);
    return `
      <div class="session-card" data-sid="${session.id}">
        <div class="category">${session.category}</div>
        <h3>${session.name}</h3>
        <div class="meta">${totalEx} exercises &middot; ${session.blocks.length} block${session.blocks.length > 1 ? 's' : ''}</div>
      </div>
    `;
  }).join('');

  container.querySelectorAll('.session-card').forEach(card => {
    card.addEventListener('click', () => {
      previousView = containerId === 'today-session-list' ? 'today' : 'sessions';
      openWorkout(card.dataset.sid);
    });
  });
}

// ── Open Workout ──
function openWorkout(sessionId) {
  currentSessionId = sessionId;
  const session = PROGRAM.sessions.find(s => s.id === sessionId);
  if (!session) return;

  document.getElementById('workout-header').innerHTML = `
    <h2>${session.name}</h2>
    <div class="session-info">${session.category} &middot; ${new Date().toLocaleDateString('en-GB')}</div>
  `;

  const blocksHtml = session.blocks.map((block, bi) => {
    const restParts = [];
    if (block.restBefore) restParts.push(block.restBefore + ' rest before');
    restParts.push(block.rest);

    return `
      <div class="block-section">
        <div class="block-info">
          <span>${block.rounds} round${parseInt(block.rounds) > 1 || block.rounds.includes('-') ? 's' : ''}</span>
          <span class="rest">${restParts.join(' | ')}</span>
        </div>
        ${block.exercises.map(ex => renderExerciseRow(ex)).join('')}
      </div>
    `;
  }).join('');

  document.getElementById('workout-blocks').innerHTML = blocksHtml;
  document.getElementById('workout-deload').checked = false;
  document.getElementById('workout-notes').value = '';
  document.getElementById('save-status').textContent = '';
  document.getElementById('save-status').className = 'status-msg';

  // Wire up checkboxes
  document.querySelectorAll('.exercise-checkbox').forEach(cb => {
    cb.addEventListener('change', () => {
      cb.closest('.exercise-row').classList.toggle('completed', cb.checked);
    });
  });

  // Wire up toggle notes
  document.querySelectorAll('.toggle-notes').forEach(btn => {
    btn.addEventListener('click', () => {
      const notes = btn.nextElementSibling;
      notes.classList.toggle('show');
      btn.textContent = notes.classList.contains('show') ? 'Hide coaching notes' : 'Coaching notes';
    });
  });

  showView('workout');
}

function renderExerciseRow(ex) {
  const tags = [];
  if (ex.tempo) tags.push(`<span class="tag tempo">${ex.tempo}</span>`);
  if (ex.progressive) tags.push(`<span class="tag progressive">${ex.progressive}</span>`);

  return `
    <div class="exercise-row" data-eid="${ex.id}">
      <div class="exercise-top">
        <input type="checkbox" class="exercise-checkbox" data-eid="${ex.id}">
        <div class="exercise-info">
          <div class="exercise-name"><span class="code">${ex.code}</span> ${ex.name}</div>
          <div class="exercise-prescription">${ex.prescription}</div>
          ${tags.length ? `<div class="exercise-tags">${tags.join('')}</div>` : ''}
          <button type="button" class="toggle-notes">Coaching notes</button>
          <div class="exercise-notes-text">${ex.notes}</div>
        </div>
      </div>
      <div class="exercise-extras">
        <textarea data-field="notes" data-eid="${ex.id}" rows="1" placeholder="Notes (optional)"></textarea>
        <input type="url" data-field="video" data-eid="${ex.id}" placeholder="Video link (optional)">
      </div>
    </div>
  `;
}

// ── Save Workout ──
async function saveWorkout() {
  const session = PROGRAM.sessions.find(s => s.id === currentSessionId);
  if (!session) return;

  const saveBtn = document.getElementById('save-workout');
  const status = document.getElementById('save-status');
  saveBtn.disabled = true;
  status.textContent = 'Saving...';
  status.className = 'status-msg loading';

  // Collect exercise data
  const exerciseData = [];
  session.blocks.forEach(block => {
    block.exercises.forEach(ex => {
      const checkbox = document.querySelector(`.exercise-checkbox[data-eid="${ex.id}"]`);
      const notesEl = document.querySelector(`textarea[data-eid="${ex.id}"][data-field="notes"]`);
      const videoEl = document.querySelector(`input[data-eid="${ex.id}"][data-field="video"]`);

      exerciseData.push({
        exercise_id: ex.id,
        exercise_name: `${ex.code} ${ex.name}`,
        completed: checkbox ? checkbox.checked : false,
        notes: notesEl ? notesEl.value.trim() : '',
        video_url: videoEl ? videoEl.value.trim() : ''
      });
    });
  });

  // Insert workout
  const { data: workout, error: wErr } = await sb
    .from('workouts')
    .insert({
      user_id: currentUser.id,
      session_id: currentSessionId,
      session_name: session.name,
      date: new Date().toISOString().split('T')[0],
      is_deload: document.getElementById('workout-deload').checked,
      notes: document.getElementById('workout-notes').value.trim() || null
    })
    .select()
    .single();

  if (wErr) {
    status.textContent = 'Error: ' + wErr.message;
    status.className = 'status-msg error';
    saveBtn.disabled = false;
    return;
  }

  // Insert exercise logs
  const logs = exerciseData.map(ex => ({
    workout_id: workout.id,
    exercise_id: ex.exercise_id,
    exercise_name: ex.exercise_name,
    completed: ex.completed,
    notes: ex.notes || null,
    video_url: ex.video_url || null
  }));

  const { error: eErr } = await sb.from('exercise_logs').insert(logs);

  if (eErr) {
    status.textContent = 'Workout saved but exercise details failed: ' + eErr.message;
    status.className = 'status-msg error';
    saveBtn.disabled = false;
    return;
  }

  status.textContent = 'Workout saved!';
  status.className = 'status-msg success';
  saveBtn.disabled = false;
}

// ── History ──
async function loadHistory() {
  const container = document.getElementById('history-list');
  container.innerHTML = '<div class="no-data">Loading...</div>';

  const { data, error } = await sb
    .from('workouts')
    .select('*')
    .eq('user_id', currentUser.id)
    .order('date', { ascending: false })
    .order('created_at', { ascending: false })
    .limit(50);

  if (error) {
    container.innerHTML = `<div class="no-data">Error loading history: ${error.message}</div>`;
    return;
  }

  if (!data || data.length === 0) {
    container.innerHTML = '<div class="no-data">No workouts recorded yet. Pick a session and start!</div>';
    return;
  }

  container.innerHTML = data.map(w => {
    const dateStr = new Date(w.date + 'T00:00:00').toLocaleDateString('en-GB', {
      weekday: 'short', day: 'numeric', month: 'short'
    });
    return `
      <div class="history-entry" data-wid="${w.id}">
        <div class="date">${dateStr}${w.is_deload ? '<span class="deload-badge">Deload</span>' : ''}</div>
        <div class="session-name">${w.session_name}</div>
        ${w.notes ? `<div class="summary">${w.notes}</div>` : ''}
      </div>
    `;
  }).join('');

  container.querySelectorAll('.history-entry').forEach(entry => {
    entry.addEventListener('click', () => openDetail(entry.dataset.wid, data));
  });
}

async function openDetail(workoutId, workoutsCache) {
  const workout = workoutsCache.find(w => w.id === workoutId);
  if (!workout) return;

  const { data: logs } = await sb
    .from('exercise_logs')
    .select('*')
    .eq('workout_id', workoutId)
    .order('created_at', { ascending: true });

  const dateStr = new Date(workout.date + 'T00:00:00').toLocaleDateString('en-GB', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });

  const content = document.getElementById('detail-content');
  content.innerHTML = `
    <div class="detail-header">
      <h2>${workout.session_name}${workout.is_deload ? ' <span class="deload-badge">Deload</span>' : ''}</h2>
      <div class="date">${dateStr}</div>
      ${workout.notes ? `<div class="notes">${workout.notes}</div>` : ''}
    </div>
    ${(logs || []).map(log => `
      <div class="detail-exercise">
        <span class="status-icon">${log.completed ? '&#9745;' : '&#9744;'}</span>
        <strong>${log.exercise_name}</strong>
        ${log.notes ? `<div class="ex-notes">${log.notes}</div>` : ''}
        ${log.video_url ? `<div class="ex-video"><a href="${log.video_url}" target="_blank">Video</a></div>` : ''}
      </div>
    `).join('')}
  `;

  showView('detail');
}
