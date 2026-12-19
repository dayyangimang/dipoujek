// ========== SAFE STORAGE HELPERS ==========
function safeJsonParse(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function escapeHtml(str) {
  return String(str).replace(/[&<>'"]/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  })[c]);
}

function normalizeEntry(entry) {
  return {
    jam: String(entry?.jam || '').trim() || '—',
    matkul: String(entry?.matkul || '').trim() || '—'
  };
}

// ========== ELEMENTS ==========
const themeToggle = document.getElementById('themeToggle');
const themeIconSun = document.getElementById('themeIconSun');
const themeIconMoon = document.getElementById('themeIconMoon');

const clockTrigger = document.getElementById('clockTrigger');
const todayEl = document.getElementById('today');
const currentTimeEl = document.getElementById('currentTime');
const headerTimerBtn = document.getElementById('headerTimerBtn');
const headerTimerValue = document.getElementById('headerTimerValue');

const menuDropdown = document.getElementById('menuDropdown');
const menuBackdrop = document.getElementById('menuBackdrop');
const menuClose = document.getElementById('menuClose');
const dockMenuBtn = document.getElementById('dockMenuBtn');
const notesMenuLink = document.getElementById('notesMenuLink');
const calcMenuLink = document.getElementById('calcMenuLink');
const timerLink = document.getElementById('timerLink');

const clockModal = document.getElementById('clockModal');
const clockDisplay = document.getElementById('clockDisplay');
const clockClose = document.getElementById('clockClose');
const clockFormatBtn = document.getElementById('clockFormatBtn');
const clockFormatValue = document.getElementById('clockFormatValue');
const clockTimerBtn = document.getElementById('clockTimerBtn');
const clockTimerValue = document.getElementById('clockTimerValue');

const calendarModal = document.getElementById('calendarModal');
const calendarClose = document.getElementById('calendarClose');
const calendarTitle = document.getElementById('calendarTitle');
const calendarGrid = document.getElementById('calendarGrid');
const prevMonth = document.getElementById('prevMonth');
const nextMonth = document.getElementById('nextMonth');
const calendarTitleSm = document.getElementById('calendarTitleSm');
const calendarGridSm = document.getElementById('calendarGridSm');
const prevMonthSm = document.getElementById('prevMonthSm');
const nextMonthSm = document.getElementById('nextMonthSm');

const scheduleModal = document.getElementById('scheduleModal');
const scheduleClose = document.getElementById('scheduleClose');
const scheduleTabs = document.getElementById('scheduleTabs');
const scheduleBody = document.getElementById('scheduleBody');
const scheduleTableWrap = document.getElementById('scheduleTableWrap');
const scheduleEditor = document.getElementById('scheduleEditor');
const scheduleEditBtn = document.getElementById('scheduleEditBtn');
const scheduleTabsSm = document.getElementById('scheduleTabsSm');
const scheduleWrapSm = document.getElementById('scheduleWrapSm');
const scheduleBodySm = document.getElementById('scheduleBodySm');
const scheduleEditorSm = document.getElementById('scheduleEditorSm');
const scheduleEditBtnSm = document.getElementById('scheduleEditBtnSm');
const scheduleEditLabelSm = document.getElementById('scheduleEditLabelSm');

const timerModal = document.getElementById('timerModal');
const timerClose = document.getElementById('timerClose');
const timerDisplay = document.getElementById('timerDisplay');
const timerMinutes = document.getElementById('timerMinutes');
const timerSeconds = document.getElementById('timerSeconds');
const timerStartBtn = document.getElementById('timerStartBtn');
const timerResetBtn = document.getElementById('timerResetBtn');
const timerAlarm = document.getElementById('timerAlarm');

const noteTitle = document.getElementById('noteTitle');
const noteContent = document.getElementById('noteContent');
const noteStatus = document.getElementById('noteStatus');
const saveNoteBtn = document.getElementById('saveNoteBtn');
const newNoteBtn = document.getElementById('newNoteBtn');
const notesList = document.getElementById('notesList');

const calcModal = document.getElementById('calcModal');
const calcClose = document.getElementById('calcClose');
const calcFormatToggle = document.getElementById('calcFormatToggle');
const calcClearHistory = document.getElementById('calcClearHistory');
const calcExpression = document.getElementById('calcExpression');
const calcResult = document.getElementById('calcResult');
const calcHistoryList = document.getElementById('calcHistoryList');
const calcHistoryEmpty = document.getElementById('calcHistoryEmpty');

const dockCalc = document.getElementById('dockCalc');
const dockCalendar = document.getElementById('dockCalendar');
const dockSchedule = document.getElementById('dockSchedule');
const dockTimer = document.getElementById('dockTimer');

document.querySelectorAll('.dock-item').forEach(item => {
  item.addEventListener('pointermove', event => {
    const rect = item.getBoundingClientRect();
    item.style.setProperty('--x', `${event.clientX - rect.left}px`);
    item.style.setProperty('--y', `${event.clientY - rect.top}px`);
  });
});

// ========== THEME ==========
function applyTheme(theme) {
  const resolved = theme === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = resolved;
  const isDark = resolved === 'dark';
  themeIconSun.style.display = isDark ? 'block' : 'none';
  themeIconMoon.style.display = isDark ? 'none' : 'block';
}

applyTheme(localStorage.getItem('ruang-kuliah-theme') || 'dark');

themeToggle.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  localStorage.setItem('ruang-kuliah-theme', next);
});

// ========== TIME & CLOCK ==========
let clockFormat = localStorage.getItem('ruang-kuliah-clock-format') === '12h' ? '12h' : '24h';
clockFormatValue.textContent = clockFormat;
let timerRemaining = 0;
let timerInterval = null;

function updateDateTime() {
  const now = new Date();
  const dateStr = new Intl.DateTimeFormat('id-ID', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }).format(now);
  let h = now.getHours();
  const m = String(now.getMinutes()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');

  todayEl.textContent = dateStr;
  if (clockFormat === '12h') {
    const pm = h >= 12;
    h = h % 12 || 12;
    const hStr = String(h).padStart(2, '0');
    currentTimeEl.textContent = `${hStr}:${m} ${pm ? 'PM' : 'AM'}`;
    clockDisplay.textContent = `${hStr}:${m}:${s} ${pm ? 'PM' : 'AM'}`;
  } else {
    const hStr = String(h).padStart(2, '0');
    currentTimeEl.textContent = `${hStr}:${m}`;
    clockDisplay.textContent = `${hStr}:${m}:${s}`;
  }
}

updateDateTime();
setInterval(updateDateTime, 1000);

clockTrigger.addEventListener('click', () => openGenieModal(clockModal, clockModal.querySelector('.modal-content')));
clockClose.addEventListener('click', () => closeGenieModal(clockModal, clockModal.querySelector('.modal-content')));
clockFormatBtn.addEventListener('click', () => {
  clockFormat = clockFormat === '24h' ? '12h' : '24h';
  localStorage.setItem('ruang-kuliah-clock-format', clockFormat);
  clockFormatValue.textContent = clockFormat;
  updateDateTime();
});
clockTimerBtn.addEventListener('click', () => {
  closeGenieModal(clockModal, clockModal.querySelector('.modal-content'));
  openGenieModal(timerModal, timerModal.querySelector('.modal-content'));
});

// ========== MENU OVERLAY — macOS Genie Effect ==========
let activeRaf = null;

function animateGenie(panel, backdrop, open, duration = 460) {
  const isDockMenu = panel === menuDropdown;
  if (activeRaf) cancelAnimationFrame(activeRaf);
  const start = performance.now();
  const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);
  const easeInOutCubic = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  backdrop.classList.add('is-animating');
  if (open) backdrop.classList.add('is-open');

  function frame(now) {
    const raw = Math.min((now - start) / duration, 1);
    const eased = open ? easeOutQuart(raw) : easeInOutCubic(raw);
    const p = open ? eased : 1 - eased;
    const inv = 1 - p;

    const ty = inv * 180;
    const sx = 0.14 + 0.86 * p;
    const sy = 0.12 + 0.88 * Math.pow(p, 0.72);
    const pinch = Math.sin(p * Math.PI) * 26;

    const pts = [];
    const steps = 6;
    for (let i = 0; i <= steps; i++) {
      const y = (i / steps) * 100;
      const left = Math.pow(i / steps, 1.65) * pinch;
      pts.push(`${left.toFixed(1)}% ${y.toFixed(0)}%`);
    }
    for (let i = steps; i >= 0; i--) {
      const y = (i / steps) * 100;
      const right = 100 - Math.pow(i / steps, 1.65) * pinch;
      pts.push(`${right.toFixed(1)}% ${y.toFixed(0)}%`);
    }

    panel.style.clipPath = `polygon(${pts.join(',')})`;
    panel.style.transform = `${isDockMenu ? 'translateX(-50%) ' : ''}translateY(${ty.toFixed(2)}px) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
    panel.style.opacity = String(Math.min(1, p * 2.2));
    panel.style.filter = `blur(${(inv * 2.5).toFixed(2)}px)`;

    if (raw < 1) {
      activeRaf = requestAnimationFrame(frame);
    } else {
      activeRaf = null;
      backdrop.classList.remove('is-animating');
      if (!open) {
        backdrop.classList.remove('is-open');
        panel.classList.remove('open');
        panel.classList.remove('is-closing');
        panel.style.clipPath = '';
        panel.style.transform = '';
        panel.style.opacity = '';
        panel.style.filter = '';
      } else {
        panel.style.clipPath = '';
        panel.style.transform = isDockMenu ? 'translateX(-50%)' : '';
        panel.style.opacity = '';
        panel.style.filter = '';
      }
    }
  }
  activeRaf = requestAnimationFrame(frame);
}

function openMenu() {
  animateGenie(menuDropdown, menuBackdrop, true, 460);
  menuDropdown.scrollTop = 0;
  dockMenuBtn.setAttribute('aria-expanded', 'true');
  menuDropdown.classList.add('open');
}

function closeMenu() {
  animateGenie(menuDropdown, menuBackdrop, false, 460);
  dockMenuBtn.setAttribute('aria-expanded', 'false');
}

dockMenuBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  if (menuDropdown.classList.contains('open')) closeMenu();
  else openMenu();
});

menuBackdrop.addEventListener('click', closeMenu);
menuClose.addEventListener('click', closeMenu);
menuDropdown.addEventListener('click', (e) => e.stopPropagation());

notesMenuLink.addEventListener('click', (e) => {
  e.preventDefault();
  closeMenu();
  document.getElementById('notes').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  noteTitle.focus();
});

menuDropdown.querySelectorAll('a[target="_blank"]').forEach(link => {
  link.addEventListener('click', () => closeMenu());
});

// ========== GENIE MODAL HELPER ==========
function openGenieModal(overlay, content) {
  overlay.classList.add('is-animating', 'is-open');
  content.classList.add('open');
  animateGenie(content, overlay, true, 460);
}

function closeGenieModal(overlay, content) {
  content.classList.add('is-closing');
  content.classList.remove('open');
  animateGenie(content, overlay, false, 460);
}

// ========== CALENDAR ==========
const currentDate = new Date();
let calendarMonth = currentDate.getMonth();
const calendarMonths = Array.from({ length: 13 }, (_, i) => new Date(currentDate.getFullYear(), i, 1));
const monthFormatter = new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' });
const shortMonthFormatter = new Intl.DateTimeFormat('id-ID', { month: 'short' });
const weekdayShort = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

function renderCalendar(targetGrid, targetTitle, monthIndex, isCard) {
  const month = calendarMonths[monthIndex];
  if (targetTitle) targetTitle.textContent = monthFormatter.format(month);
  const firstDay = new Date(month.getFullYear(), month.getMonth(), 1).getDay();
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const shortMon = shortMonthFormatter.format(month);

  let html = weekdayShort.map(d => `<div class="calendar-weekday">${d}</div>`).join('');
  html += Array.from({ length: firstDay }, () => '<div class="calendar-day empty"></div>').join('');
  html += Array.from({ length: daysInMonth }, (_, i) => {
    const day = i + 1;
    const isToday =
      month.getFullYear() === currentDate.getFullYear() &&
      month.getMonth() === currentDate.getMonth() &&
      day === currentDate.getDate();
    if (isToday && isCard) {
      return `<div class="calendar-day today"><span>${day}</span><span class="cal-today-mon">${escapeHtml(shortMon)}</span></div>`;
    }
    return `<div class="calendar-day${isToday ? ' today' : ''}">${day}</div>`;
  }).join('');

  targetGrid.innerHTML = html;
}

function refreshCalendars() {
  renderCalendar(calendarGrid, calendarTitle, calendarMonth, false);
  renderCalendar(calendarGridSm, calendarTitleSm, calendarMonth, true);
  prevMonth.disabled = prevMonthSm.disabled = calendarMonth === 0;
  nextMonth.disabled = nextMonthSm.disabled = calendarMonth === calendarMonths.length - 1;
}

prevMonth.addEventListener('click', () => { if (calendarMonth > 0) { calendarMonth--; refreshCalendars(); } });
nextMonth.addEventListener('click', () => { if (calendarMonth < calendarMonths.length - 1) { calendarMonth++; refreshCalendars(); } });
prevMonthSm.addEventListener('click', () => { if (calendarMonth > 0) { calendarMonth--; refreshCalendars(); } });
nextMonthSm.addEventListener('click', () => { if (calendarMonth < calendarMonths.length - 1) { calendarMonth++; refreshCalendars(); } });

dockCalendar.addEventListener('click', () => openGenieModal(calendarModal, calendarModal.querySelector('.modal-content')));
calendarClose.addEventListener('click', () => closeGenieModal(calendarModal, calendarModal.querySelector('.modal-content')));
refreshCalendars();

// ========== SCHEDULE ==========
const scheduleDays = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];
const scheduleConfigs = {
  informatika: {
    label: 'Informatika UNDIP',
    key: 'studispace-class-schedule-v2',
    defaults: {
      Senin: [{ jam: '07.00 - 10.20', matkul: 'Struktur Diskret' }],
      Selasa: [],
      Rabu: [{ jam: '10.30 - 12.10', matkul: 'Matematik 1' }, { jam: '13.00 - 15.30', matkul: 'Dasar Sistem' }],
      Kamis: [{ jam: '07.00 - 09.30', matkul: 'Dasar Pemrograman' }, { jam: '15.40 - 18.10', matkul: 'Aljabar Linear' }],
      Jumat: [{ jam: '07.00 - 08.40', matkul: 'Bahasa Indonesia' }, { jam: '08.50 - 10.30', matkul: 'Pancasila' }, { jam: '10.40 - 11.30', matkul: 'Bahasa Inggris' }]
    }
  },
  upn: {
    label: 'Manajemen UPN',
    key: 'studispace-class-schedule-upn',
    defaults: {
      Senin: [{ jam: '09.30 - 12.00', matkul: 'Matematika Ekonomi' }, { jam: '12.15 - 13.45', matkul: 'Bahasa Indonesia' }],
      Selasa: [{ jam: '08.15 - 09.15', matkul: 'Olahraga' }, { jam: '12.00 - 13.45', matkul: 'Dasar Manajemen' }, { jam: '14.30 - 16.15', matkul: 'Ekonomi Mikro' }],
      Rabu: [],
      Kamis: [{ jam: '09.00 - 11.15', matkul: 'Agama' }, { jam: '16.30 - 18.15', matkul: 'PKN' }],
      Jumat: [{ jam: '07.30 - 08.45', matkul: 'Dasar Akuntansi' }, { jam: '09.30 - 11.15', matkul: 'Bahasa Inggris' }]
    }
  }
};

const activeScheduleKey = 'studispace-active-schedule';
let activeScheduleId = localStorage.getItem(activeScheduleKey) || 'informatika';
if (!scheduleConfigs[activeScheduleId]) activeScheduleId = 'informatika';

function loadSchedule(id) {
  const config = scheduleConfigs[id];
  const stored = safeJsonParse(config.key, null);
  const schedule = {};
  scheduleDays.forEach(day => {
    const source = Array.isArray(stored?.[day]) ? stored[day] : (config.defaults[day] || []);
    schedule[day] = source.map(normalizeEntry);
  });
  return schedule;
}

let classSchedule = loadSchedule(activeScheduleId);
let scheduleDraft = null;
let scheduleEditing = false;

function saveSchedule() {
  localStorage.setItem(scheduleConfigs[activeScheduleId].key, JSON.stringify(classSchedule));
}

function renderScheduleTabs() {
  const html = Object.keys(scheduleConfigs).map(id =>
    `<button class="schedule-tab${id === activeScheduleId ? ' active' : ''}" type="button" data-id="${id}">${scheduleConfigs[id].label}</button>`
  ).join('');
  scheduleTabs.innerHTML = html;
  scheduleTabsSm.innerHTML = html;

  document.querySelectorAll('#scheduleTabs .schedule-tab, #scheduleTabsSm .schedule-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.dataset.id !== activeScheduleId) {
        setScheduleEditing(false);
        activeScheduleId = btn.dataset.id;
        localStorage.setItem(activeScheduleKey, activeScheduleId);
        classSchedule = loadSchedule(activeScheduleId);
        renderScheduleTabs();
        renderScheduleTables();
      }
    });
  });
}

function renderScheduleTables() {
  const rowsHtml = scheduleDays.map(day => {
    const entries = classSchedule[day] || [];
    if (!entries.length) {
      return `<tr><th>${day}</th><td class="schedule-time schedule-empty">—</td><td class="schedule-empty">—</td></tr>`;
    }
    return entries.map((e, i) =>
      `<tr>${i === 0 ? `<th rowspan="${entries.length}">${day}</th>` : ''}<td class="schedule-time">${escapeHtml(e.jam)}</td><td class="schedule-course">${escapeHtml(e.matkul)}</td></tr>`
    ).join('');
  }).join('');
  scheduleBody.innerHTML = rowsHtml;
  scheduleBodySm.innerHTML = rowsHtml;
}

function buildEditorHtml() {
  return scheduleDays.map(day => {
    const list = scheduleDraft[day].length ? scheduleDraft[day] : (scheduleDraft[day] = [{ jam: '', matkul: '' }]);
    const rows = list.map((e, i) => `
      <div class="schedule-edit-row">
        <input class="schedule-edit-input" data-day="${day}" data-idx="${i}" data-field="jam" value="${escapeHtml(e.jam === '—' ? '' : e.jam)}" placeholder="07.00 - 10.20">
        <input class="schedule-edit-input" data-day="${day}" data-idx="${i}" data-field="matkul" value="${escapeHtml(e.matkul === '—' ? '' : e.matkul)}" placeholder="Mata kuliah">
        <button class="schedule-remove-btn" type="button" data-day="${day}" data-idx="${i}" aria-label="Hapus baris">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
    `).join('');
    return `<div class="schedule-edit-day"><strong>${day}</strong>${rows}<button class="schedule-add-btn" type="button" data-day="${day}">+ Tambah</button></div>`;
  }).join('');
}

function bindEditorEvents(container) {
  container.querySelectorAll('.schedule-edit-input').forEach(input => {
    input.addEventListener('input', () => {
      const day = input.dataset.day;
      const idx = parseInt(input.dataset.idx, 10);
      scheduleDraft[day][idx][input.dataset.field] = input.value;
    });
  });

  container.querySelectorAll('.schedule-remove-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      scheduleDraft[btn.dataset.day].splice(parseInt(btn.dataset.idx, 10), 1);
      renderScheduleEditors();
    });
  });

  container.querySelectorAll('.schedule-add-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      scheduleDraft[btn.dataset.day].push({ jam: '', matkul: '' });
      renderScheduleEditors();
    });
  });
}

function renderScheduleEditors() {
  const html = buildEditorHtml();
  scheduleEditor.innerHTML = html;
  scheduleEditorSm.innerHTML = html;
  bindEditorEvents(scheduleEditor);
  bindEditorEvents(scheduleEditorSm);
}

function setScheduleEditing(editing) {
  scheduleEditing = editing;
  if (editing) {
    scheduleDraft = {};
    scheduleDays.forEach(day => {
      scheduleDraft[day] = classSchedule[day].map(e => ({ ...e }));
    });
    renderScheduleEditors();
    scheduleTableWrap.hidden = true;
    scheduleEditor.hidden = false;
    scheduleBodySm.closest('table').hidden = true;
    scheduleEditorSm.hidden = false;
    scheduleEditBtn.textContent = 'Selesai';
    scheduleEditBtn.classList.add('active');
    scheduleEditLabelSm.textContent = 'Selesai';
    scheduleEditBtnSm.classList.add('active');
  } else {
    scheduleDraft = null;
    scheduleTableWrap.hidden = false;
    scheduleEditor.hidden = true;
    scheduleBodySm.closest('table').hidden = false;
    scheduleEditorSm.hidden = true;
    scheduleEditBtn.textContent = 'Ubah Jadwal';
    scheduleEditBtn.classList.remove('active');
    scheduleEditLabelSm.textContent = 'Ubah Jadwal';
    scheduleEditBtnSm.classList.remove('active');
  }
}

function toggleScheduleEdit() {
  if (!scheduleEditing) {
    setScheduleEditing(true);
  } else {
    scheduleDays.forEach(day => {
      classSchedule[day] = scheduleDraft[day]
        .filter(e => e.jam.trim() || e.matkul.trim())
        .map(normalizeEntry);
    });
    saveSchedule();
    renderScheduleTables();
    setScheduleEditing(false);
  }
}

scheduleEditBtn.addEventListener('click', toggleScheduleEdit);
scheduleEditBtnSm.addEventListener('click', toggleScheduleEdit);
dockSchedule.addEventListener('click', () => openGenieModal(scheduleModal, scheduleModal.querySelector('.modal-content')));
scheduleClose.addEventListener('click', () => closeGenieModal(scheduleModal, scheduleModal.querySelector('.modal-content')));

renderScheduleTabs();
renderScheduleTables();

// ========== TIMER ==========
function renderTimer() {
  const m = Math.floor(timerRemaining / 60);
  const s = timerRemaining % 60;
  const display = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  timerDisplay.textContent = display;
  clockTimerValue.textContent = display;
  headerTimerValue.textContent = display;
  headerTimerBtn.classList.toggle('active', Boolean(timerInterval) || timerRemaining > 0);
}

function updateTimerFromInputs() {
  const m = Math.max(0, Math.min(999, parseInt(timerMinutes.value, 10) || 0));
  const s = Math.max(0, Math.min(59, parseInt(timerSeconds.value, 10) || 0));
  timerMinutes.value = m;
  timerSeconds.value = s;
  timerRemaining = m * 60 + s;
  renderTimer();
}

function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  timerStartBtn.textContent = 'Mulai';
  renderTimer();
}

function toggleTimer() {
  if (timerInterval) {
    stopTimer();
    return;
  }
  if (timerRemaining <= 0) updateTimerFromInputs();
  if (timerRemaining <= 0) return;

  timerAlarm.muted = true;
  timerAlarm.play().catch(() => {});
  setTimeout(() => {
    timerAlarm.pause();
    timerAlarm.currentTime = 0;
    timerAlarm.muted = false;
  }, 150);

  timerStartBtn.textContent = 'Jeda';
  timerInterval = setInterval(() => {
    timerRemaining--;
    renderTimer();
    if (timerRemaining <= 0) {
      stopTimer();
      timerAlarm.currentTime = 0;
      timerAlarm.play().catch(() => {});
    }
  }, 1000);
}

function openTimerModal() {
  if (!timerInterval && timerRemaining <= 0) updateTimerFromInputs();
  openGenieModal(timerModal, timerModal.querySelector('.modal-content'));
}

headerTimerBtn.addEventListener('click', openTimerModal);
dockTimer.addEventListener('click', openTimerModal);
timerLink.addEventListener('click', (e) => {
  e.preventDefault();
  closeMenu();
  openTimerModal();
});
timerClose.addEventListener('click', () => closeGenieModal(timerModal, timerModal.querySelector('.modal-content')));
timerStartBtn.addEventListener('click', toggleTimer);
timerResetBtn.addEventListener('click', () => {
  stopTimer();
  updateTimerFromInputs();
});

[timerMinutes, timerSeconds].forEach(input => {
  input.addEventListener('change', () => {
    if (!timerInterval) updateTimerFromInputs();
  });
  input.addEventListener('wheel', (e) => {
    e.preventDefault();
    if (timerInterval) return;
    const delta = e.deltaY < 0 ? 1 : -1;
    const val = parseInt(input.value, 10) || 0;
    const max = input === timerMinutes ? 999 : 59;
    input.value = Math.max(0, Math.min(max, val + delta));
    updateTimerFromInputs();
  }, { passive: false });
});

renderTimer();

// ========== TUGAS TRACKER ==========
const tasksKey = 'studispace_tasks';
let tasks = safeJsonParse(tasksKey, []);
if (!Array.isArray(tasks)) tasks = [];

const taskBadge = document.getElementById('taskBadge');
const tabCatatan = document.getElementById('tabCatatan');
const tabTugas = document.getElementById('tabTugas');
const tasksList = document.getElementById('tasksList');
const taskEmpty = document.getElementById('taskEmpty');
const taskComposer = document.getElementById('taskComposer');
const taskTitle = document.getElementById('taskTitle');
const taskCourse = document.getElementById('taskCourse');
const taskDueDate = document.getElementById('taskDueDate');
const taskDueTime = document.getElementById('taskDueTime');
const saveTaskBtn = document.getElementById('saveTaskBtn');
const taskCancelBtn = document.getElementById('taskCancelBtn');
const taskFilters = document.getElementById('taskFilters');
const newItemLabel = document.getElementById('newItemLabel');

const calendarDateTasks = document.getElementById('calendarDateTasks');
const calendarDateTitle = document.getElementById('calendarDateTitle');
const calendarDateList = document.getElementById('calendarDateList');
const addTaskOnDateBtn = document.getElementById('addTaskOnDateBtn');

let currentTaskTab = 'catatan';
let currentTaskFilter = 'active';
let editingTaskId = null;
let selectedCalendarDate = null;

function saveTasks() {
  try {
    localStorage.setItem(tasksKey, JSON.stringify(tasks));
    updateTaskBadge();
    refreshCalendars();
    renderTasks();
  } catch (e) {
    console.error('Gagal menyimpan tugas', e);
  }
}

function updateTaskBadge() {
  const activeCount = tasks.filter(t => !t.completed && t.workspace === scheduleConfigs[activeScheduleId].label).length;
  taskBadge.textContent = activeCount;
  taskBadge.style.display = activeCount > 0 ? 'inline-flex' : 'none';
}

function updateCourseDropdown() {
  const courses = new Set();
  Object.values(classSchedule).flat().forEach(e => {
    if (e.matkul && e.matkul !== '—') courses.add(e.matkul);
  });
  taskCourse.innerHTML = '<option value="">Mata kuliah (opsional)</option>' +
    Array.from(courses).sort().map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
}

function getTaskCountdown(dueDate, dueTime, completed) {
  if (completed) return { text: 'Selesai', class: 'countdown-future' };

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const due = new Date(dueDate);
  const diffDays = Math.ceil((due - today) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) return { text: 'Terlambat', class: 'countdown-overdue' };
  if (diffDays === 0) {
    const timeText = dueTime ? ` (${dueTime})` : '';
    return { text: `Hari ini${timeText}`, class: 'countdown-today' };
  }
  if (diffDays === 1) return { text: 'H-1', class: 'countdown-soon' };
  if (diffDays <= 7) return { text: `H-${diffDays}`, class: 'countdown-soon' };

  const d = new Date(dueDate);
  const shortDate = d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
  return { text: shortDate, class: 'countdown-future' };
}

function renderTasks() {
  const workspaceLabel = scheduleConfigs[activeScheduleId].label;
  let filtered = tasks.filter(t => t.workspace === workspaceLabel);

  const now = new Date();
  const todayStr = now.toISOString().split('T')[0];

  if (currentTaskFilter === 'active') {
    filtered = filtered.filter(t => !t.completed);
  } else if (currentTaskFilter === 'today') {
    filtered = filtered.filter(t => t.dueDate === todayStr && !t.completed);
  } else if (currentTaskFilter === 'overdue') {
    filtered = filtered.filter(t => t.dueDate < todayStr && !t.completed);
  } else if (currentTaskFilter === 'completed') {
    filtered = filtered.filter(t => t.completed);
  }

  // Sorting
  filtered.sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;

    // Non-completed sorting
    if (!a.completed) {
      const isAOverdue = a.dueDate < todayStr;
      const isBOverdue = b.dueDate < todayStr;
      if (isAOverdue !== isBOverdue) return isAOverdue ? -1 : 1;
    }

    if (a.dueDate !== b.dueDate) return a.dueDate.localeCompare(b.dueDate);

    const pPriority = { high: 0, medium: 1, low: 2 };
    if (pPriority[a.priority] !== pPriority[b.priority]) return pPriority[a.priority] - pPriority[b.priority];

    if (a.dueTime && b.dueTime) return a.dueTime.localeCompare(b.dueTime);
    if (a.dueTime) return -1;
    if (b.dueTime) return 1;

    return b.createdAt.localeCompare(a.createdAt);
  });

  if (filtered.length === 0) {
    tasksList.innerHTML = '';
    taskEmpty.hidden = false;
  } else {
    taskEmpty.hidden = true;
    tasksList.innerHTML = filtered.map(t => {
      const countdown = getTaskCountdown(t.dueDate, t.dueTime, t.completed);
      return `
        <div class="task-item ${t.completed ? 'completed' : ''}">
          <div class="task-check ${t.completed ? 'checked' : ''}" data-id="${t.id}">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <div class="task-item-content">
            <div class="task-header">
              <span class="task-title" title="${escapeHtml(t.title)}">${escapeHtml(t.title)}</span>
              <span class="task-priority-tag priority-tag-${t.priority}">${t.priority === 'high' ? 'Penting' : t.priority === 'medium' ? 'Sedang' : 'Rendah'}</span>
            </div>
            <div class="task-meta">
              ${t.course ? `<span class="task-course">${escapeHtml(t.course)}</span><span>·</span>` : ''}
              <span class="task-due">${t.dueDate}${t.dueTime ? ' ' + t.dueTime : ''}</span>
            </div>
            <span class="task-countdown ${countdown.class}">${countdown.text}</span>
          </div>
          <div class="task-actions">
            <button class="task-icon-btn" data-edit-task="${t.id}">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            </button>
            <button class="task-icon-btn delete" data-delete-task="${t.id}">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
            </button>
          </div>
        </div>
      `;
    }).join('');

    bindTaskEvents();
  }
}

function bindTaskEvents() {
  tasksList.querySelectorAll('.task-check').forEach(el => {
    el.addEventListener('click', () => {
      const id = parseInt(el.dataset.id, 10);
      const task = tasks.find(t => t.id === id);
      if (task) {
        task.completed = !task.completed;
        saveTasks();
      }
    });
  });

  tasksList.querySelectorAll('[data-edit-task]').forEach(el => {
    el.addEventListener('click', () => {
      const id = parseInt(el.dataset.editTask, 10);
      const task = tasks.find(t => t.id === id);
      if (task) {
        editingTaskId = id;
        taskTitle.value = task.title;
        taskCourse.value = task.course;
        taskDueDate.value = task.dueDate;
        taskDueTime.value = task.dueTime;
        document.querySelector(`input[name="taskPriority"][value="${task.priority}"]`).checked = true;

        taskComposer.hidden = false;
        tabTugas.classList.add('composer-open');
        taskTitle.focus();
      }
    });
  });

  tasksList.querySelectorAll('[data-delete-task]').forEach(el => {
    el.addEventListener('click', () => {
      const id = parseInt(el.dataset.deleteTask, 10);
      tasks = tasks.filter(t => t.id !== id);
      saveTasks();
    });
  });
}

function switchTab(tabId) {
  currentTaskTab = tabId;
  document.querySelectorAll('.note-tab').forEach(btn => btn.classList.toggle('active', btn.dataset.tab === tabId));
  tabCatatan.classList.toggle('active', tabId === 'catatan');
  tabTugas.classList.toggle('active', tabId === 'tugas');

  if (tabId === 'catatan') {
    newItemLabel.textContent = 'Catatan Baru';
    taskComposer.hidden = true;
  } else {
    newItemLabel.textContent = 'Tambah Tugas';
    updateCourseDropdown();
    renderTasks();
  }
}

document.querySelectorAll('.note-tab').forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

document.querySelectorAll('.filter-pill').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    currentTaskFilter = btn.dataset.filter;
    renderTasks();
  });
});

saveTaskBtn.addEventListener('click', () => {
  if (!taskTitle.value.trim() || !taskDueDate.value) return;

  const priority = document.querySelector('input[name="taskPriority"]:checked').value;
  const task = {
    id: editingTaskId || Date.now(),
    title: taskTitle.value.trim(),
    course: taskCourse.value,
    workspace: scheduleConfigs[activeScheduleId].label,
    dueDate: taskDueDate.value,
    dueTime: taskDueTime.value,
    priority: priority,
    completed: editingTaskId ? tasks.find(t => t.id === editingTaskId).completed : false,
    createdAt: editingTaskId ? tasks.find(t => t.id === editingTaskId).createdAt : new Date().toISOString()
  };

  const idx = tasks.findIndex(t => t.id === editingTaskId);
  if (idx >= 0) tasks[idx] = task;
  else tasks.push(task);

  saveTasks();
  editingTaskId = null;
  taskComposer.hidden = true;
  taskTitle.value = '';
  taskDueTime.value = '';
});

taskCancelBtn.addEventListener('click', () => {
  editingTaskId = null;
  taskComposer.hidden = true;
  taskTitle.value = '';
  taskDueTime.value = '';
});

newNoteBtn.addEventListener('click', () => {
  if (currentTaskTab === 'catatan') {
    clearNote();
  } else {
    editingTaskId = null;
    taskTitle.value = '';
    taskCourse.value = '';
    taskDueDate.value = new Date().toISOString().split('T')[0];
    taskDueTime.value = '';
    document.querySelector('input[name="taskPriority"][value="medium"]').checked = true;
    taskComposer.hidden = !taskComposer.hidden;
    if (!taskComposer.hidden) taskTitle.focus();
  }
});

// ========== INTEGRATED CALENDAR DOTS & TASKS ==========
function getTaskStatusForDate(dateStr) {
  const workspaceLabel = scheduleConfigs[activeScheduleId].label;
  const dateTasks = tasks.filter(t => t.dueDate === dateStr && t.workspace === workspaceLabel);
  if (dateTasks.length === 0) return null;

  const allCompleted = dateTasks.every(t => t.completed);
  if (allCompleted) return { status: 'all-completed', count: dateTasks.length, dots: ['completed'] };

  const pending = dateTasks.filter(t => !t.completed);
  const now = new Date();
  const todayStr = now.toISOString().split('T')[0];
  const isOverdue = dateStr < todayStr;

  const dots = [];
  const sortedPending = [...pending].sort((a,b) => {
    const p = { high: 0, medium: 1, low: 2 };
    return p[a.priority] - p[b.priority];
  });

  sortedPending.slice(0, 3).forEach(t => {
    if (isOverdue) dots.push('high-pending');
    else dots.push(`${t.priority}-pending`);
  });

  return { status: isOverdue ? 'overdue' : 'pending', count: dateTasks.length, dots };
}

function renderTaskDots(dateStr) {
  const result = getTaskStatusForDate(dateStr);
  if (!result) return '';

  const dotsHtml = result.dots.map(d => `<span class="calendar-task-dot ${d}"></span>`).join('');
  const badgeHtml = result.count > 3 ? `<span class="calendar-task-count">+${result.count - 3}</span>` : '';
  return `<div class="calendar-task-dots">${dotsHtml}${badgeHtml}</div>`;
}

function showTasksForDate(dateStr) {
  selectedCalendarDate = dateStr;
  const workspaceLabel = scheduleConfigs[activeScheduleId].label;
  const dateTasks = tasks.filter(t => t.dueDate === dateStr && t.workspace === workspaceLabel);

  const d = new Date(dateStr);
  calendarDateTitle.textContent = `Tugas pada ${d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}`;
  calendarDateTasks.hidden = false;

  if (dateTasks.length === 0) {
    calendarDateList.innerHTML = '<p class="calendar-date-empty">Tidak ada tugas pada tanggal ini.</p>';
  } else {
    calendarDateList.innerHTML = dateTasks.map(t => {
      const countdown = getTaskCountdown(t.dueDate, t.dueTime, t.completed);
      return `
        <div class="calendar-date-item">
          <span class="calendar-task-dot ${t.completed ? 'completed' : t.priority + '-pending'}"></span>
          <span class="task-title">${escapeHtml(t.title)}</span>
          <span class="task-countdown ${countdown.class}">${countdown.text}</span>
        </div>
      `;
    }).join('');
  }
}

addTaskOnDateBtn.addEventListener('click', () => {
  if (selectedCalendarDate) {
    closeGenieModal(calendarModal, calendarModal.querySelector('.modal-content'));
    switchTab('tugas');
    editingTaskId = null;
    taskTitle.value = '';
    taskDueDate.value = selectedCalendarDate;
    taskComposer.hidden = false;
    taskTitle.focus();
  }
});

// Update renderCalendar to include dots and click
const originalRenderCalendar = renderCalendar;
renderCalendar = function(targetGrid, targetTitle, monthIndex, isCard) {
  originalRenderCalendar(targetGrid, targetTitle, monthIndex, isCard);

  const month = calendarMonths[monthIndex];
  const year = month.getFullYear();
  const mon = month.getMonth();

  targetGrid.querySelectorAll('.calendar-day:not(.empty)').forEach(dayEl => {
    const day = parseInt(dayEl.querySelector('span')?.textContent || dayEl.textContent, 10);
    const dateStr = `${year}-${String(mon + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

    const dotsHtml = renderTaskDots(dateStr);
    if (dotsHtml) dayEl.insertAdjacentHTML('beforeend', dotsHtml);

    dayEl.addEventListener('click', () => {
      targetGrid.querySelectorAll('.calendar-day').forEach(d => d.classList.remove('selected'));
      dayEl.classList.add('selected');
      if (!isCard) {
        showTasksForDate(dateStr);
      } else {
        openGenieModal(calendarModal, calendarModal.querySelector('.modal-content'));
        showTasksForDate(dateStr);
      }
    });
  });
};

// Override renderScheduleTabs to sync tasks
const originalRenderScheduleTabs = renderScheduleTabs;
renderScheduleTabs = function() {
  originalRenderScheduleTabs();
  updateTaskBadge();
  if (currentTaskTab === 'tugas') renderTasks();
  refreshCalendars();
};

updateTaskBadge();
renderTasks();
refreshCalendars();

// ========== INTEGRATED CALCULATOR ==========
const calcHistoryKey = 'ruang-kuliah-calculator-history';
const calcSepKey = 'ruang-kuliah-calculator-thousand-separator';
const calcNS = {
  current: '0',
  formula: '',
  history: safeJsonParse(calcHistoryKey, []),
  thousandSeparator: localStorage.getItem(calcSepKey) !== 'off'
};
if (!Array.isArray(calcNS.history)) calcNS.history = [];

function calcFormatNumber(value) {
  if (!calcNS.thousandSeparator) return String(value);
  const parts = String(value).split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return parts.join(',');
}

function calcUpdateDisplay() {
  calcResult.textContent = calcFormatNumber(calcNS.current);
  calcExpression.textContent = calcNS.formula || '\xa0';
}

function calcSyncFormatBtn() {
  calcFormatToggle.setAttribute('aria-pressed', String(calcNS.thousandSeparator));
  calcFormatToggle.textContent = `Pemisah ribuan: ${calcNS.thousandSeparator ? 'Aktif' : 'Nonaktif'}`;
}

function calcRenderHistory() {
  if (!calcNS.history.length) {
    calcHistoryList.innerHTML = '';
    calcHistoryEmpty.hidden = false;
    return;
  }
  calcHistoryEmpty.hidden = true;
  calcHistoryList.innerHTML = calcNS.history.map(item => `
    <div class="calc-history-item">
      <span>${escapeHtml(item.expr)}</span>
      <strong>= ${escapeHtml(item.result)}</strong>
    </div>
  `).join('');
}

function calcEvaluateSafe(expr) {
  const normalized = expr.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/,/g, '.');
  if (!/^[0-9+\-*/().\s]+$/.test(normalized)) throw new Error('Invalid');
  const val = Function(`"use strict"; return (${normalized});`)();
  if (typeof val !== 'number' || !Number.isFinite(val)) throw new Error('Invalid');
  return String(Number(val.toFixed(6)));
}

function calcHandleValue(val) {
  const opMap = { '*': '×', '/': '÷', '-': '−' };
  if (['+', '*', '/', '-'].includes(val)) {
    calcNS.formula += ` ${calcNS.current} ${opMap[val] || val} `;
    calcNS.current = '0';
  } else if (val === '%') {
    calcNS.current = String(Number(calcNS.current) / 100);
  } else if (val === '.') {
    if (!calcNS.current.includes('.')) calcNS.current += '.';
  } else {
    if (calcNS.current === '0') calcNS.current = val;
    else calcNS.current += val;
  }
  calcUpdateDisplay();
}

function calcHandleClear() {
  calcNS.current = '0';
  calcNS.formula = '';
  calcUpdateDisplay();
}

function calcHandleBackspace() {
  calcNS.current = calcNS.current.length > 1 ? calcNS.current.slice(0, -1) : '0';
  calcUpdateDisplay();
}

function calcHandleEquals() {
  try {
    const fullExpr = (calcNS.formula + calcNS.current).trim();
    const res = calcEvaluateSafe(fullExpr);
    calcNS.history.unshift({ expr: fullExpr, result: res });
    if (calcNS.history.length > 20) calcNS.history.pop();
    localStorage.setItem(calcHistoryKey, JSON.stringify(calcNS.history));
    calcNS.formula = '';
    calcNS.current = res;
    calcRenderHistory();
    calcUpdateDisplay();
  } catch {
    calcResult.textContent = 'Error';
  }
}

function openCalcModal() {
  calcSyncFormatBtn();
  calcUpdateDisplay();
  calcRenderHistory();
  openGenieModal(calcModal, calcModal.querySelector('.modal-content'));
}

calcModal.querySelectorAll('.calc-key').forEach(btn => {
  btn.addEventListener('click', () => {
    const value = btn.dataset.value;
    const action = btn.dataset.action;
    if (value !== undefined) calcHandleValue(value);
    if (action === 'clear') calcHandleClear();
    if (action === 'backspace') calcHandleBackspace();
    if (action === 'equals') calcHandleEquals();
  });
});

calcFormatToggle.addEventListener('click', () => {
  calcNS.thousandSeparator = !calcNS.thousandSeparator;
  localStorage.setItem(calcSepKey, calcNS.thousandSeparator ? 'on' : 'off');
  calcSyncFormatBtn();
  calcUpdateDisplay();
});

calcClearHistory.addEventListener('click', () => {
  calcNS.history = [];
  localStorage.removeItem(calcHistoryKey);
  calcRenderHistory();
});

dockCalc.addEventListener('click', openCalcModal);
calcClose.addEventListener('click', () => closeGenieModal(calcModal, calcModal.querySelector('.modal-content')));
calcMenuLink.addEventListener('click', (e) => {
  e.preventDefault();
  closeMenu();
  openCalcModal();
});

calcSyncFormatBtn();
calcRenderHistory();
calcUpdateDisplay();

// ========== GLOBAL KEYBOARD HANDLERS ==========
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeMenu();
    closeAllModals();
    return;
  }
  if (!calcModal.classList.contains('open')) return;
  if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;

  if ((e.key >= '0' && e.key <= '9') || e.key === '.') {
    calcHandleValue(e.key);
  } else if (['+', '-', '*', '/'].includes(e.key)) {
    calcHandleValue(e.key);
  } else if (e.key === '%') {
    calcHandleValue('%');
  } else if (e.key === 'Enter' || e.key === '=') {
    e.preventDefault();
    calcHandleEquals();
  } else if (e.key === 'Backspace') {
    calcHandleBackspace();
  }
});
