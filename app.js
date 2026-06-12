/**
 * TBH Chest Rotation Tracker - Application Logic
 * (TBH周回チェストトラッカー - アプリケーションロジック)
 */

const mainWindowRef = window;


// Multi-language translation dictionary
const translations = {
  ja: {
    "app-title": "TBH周回チェストトラッカー",
    "pip-running-title": "タイマーは別窓で動作中です",
    "pip-running-desc": "ゲーム画面の上に重ねてご利用いただけます。",
    "btn-restore": "メイン画面に戻す",
    "btn-pip": "PiP表示",
    "btn-edit": "編集",
    "btn-done": "完了",
    "usage-title": "使い方とショートカット",
    "usage-1": "マウス操作: 各ステージ名ボタンを押すと、そのステージのタイマーがスタートします。",
    "usage-2": "Space / Enter キー: アクティブなステージ（光るインジケータ付き）のタイマーをスタートし、自動で次のステージにフォーカスが移動します。",
    "usage-3": "1 ～ 9 キー: 対応する番号のステージタイマーを直接スタートします。",
    "usage-4": "2フェーズ動作: タイマー開始後、前半は「確定CD中（赤）」、後半は「確率低下中（黄）」の順で進行します。「確率低下中」にドロップした場合は、再びボタンを押して確定CDへ戻します。",
    "usage-5": "自動周回モード: オンにすると、ステージクリア秒数が経過した後に自動でタイマーを開始し、次のステージへ自動で進みます。開始直後の「攻略中（緑）」はクリア時間のカウントダウンであり、これが終わると確定CDが開始されます。",
    "label-course": "コース選択",
    "label-interval-short": "確定CD:",
    "label-window-short": "確率低下:",
    "label-total-cd": "合計時間:",
    "edit-header": "コース周回ステージの編集",
    "btn-add-stage": "➕ ステージを追加",
    "settings-title": "通知設定",
    "label-sound-type": "通知音タイプ",
    "sound-coin": "レトロゲームコイン 🌟 (推奨)",
    "sound-chime": "クリスタルチャイム 🔔",
    "sound-beep": "シンプルビープ 🛑",
    "sound-double-beep": "ダブルビープ ⏰",
    "sound-laser": "SFレーザー 🚀",
    "sound-silent": "通知音なし (消音) 🔇",
    "label-tts": "音声読み上げ (TTS)",
    "label-flash": "画面フラッシュ通知",
    "label-volume": "通知音量",
    "btn-sound-test": "通知音テスト",
    "label-auto-sequence": "自動周回モード (クリアタイム連動)",
    "label-clear-time-inline": "クリア: {time}s",
    "label-clear-time-edit": "クリア時間:",
    
    // Dynamic translations
    "status-cooldown": "確定CD中",
    "status-window": "確率低下中",
    "status-ready": "通常確率",
    "status-clearing": "攻略中",
    "tts-ready-suffix": "準備完了",
    "tts-cooldown-suffix": "確定シーディー終了",
    "tts-clear-start": "の攻略を開始します",
    "tts-clear-end": "攻略完了。タイマーを開始します",
    "tts-test-complete": "通知テスト完了",
    "edit-label-interval": "確定CD:",
    "edit-label-window": "確率低下:",
    "edit-stage-name": "ステージ名",
    "edit-custom-time": "個別設定",
    "prompt-new-course": "新しいコース名を入力してください:",
    "prompt-default-course-name": "マイコース",
    "confirm-delete-course": "コース「{name}」を削除してもよろしいですか？",
    "alert-last-course": "最後のコースは削除できません。",
    "pip-fail": "Picture-in-Pictureの表示に失敗しました。\n・ブラウザが対応しているか確認してください(Chrome 116+, Edge等)\n・初回表示にはユーザーの操作が必要です",
    "unit-min": "分",
    "unit-sec": "秒"
  },
  en: {
    "app-title": "TBH Chest Rotation Tracker",
    "pip-running-title": "Timer is running in PiP window",
    "pip-running-desc": "You can overlay this window on top of your game screen.",
    "btn-restore": "Restore to Main Window",
    "btn-pip": "PiP Mode",
    "btn-edit": "Edit",
    "btn-done": "Done",
    "usage-title": "Usage & Shortcuts",
    "usage-1": "Mouse Control: Click any stage name button to start/reset its timer.",
    "usage-2": "Space / Enter: Start active stage (indicated with cyan glow) and advance focus automatically.",
    "usage-3": "1 - 9 Keys: Trigger corresponding stage timer directly.",
    "usage-4": "Dual-Phase: First counts down 'Cooldown (Red)', then 'Reduced Rate (Yellow)'. If a chest drops during Reduced Rate, click the stage button to reset to Cooldown.",
    "usage-5": "Auto Rotation Mode: Automatically starts the cooldown/reduced rate timer after the configured clear time passes, and advances to the next stage. The initial 'Clearing (Green)' represents the clear time countdown, after which the Cooldown begins.",
    "label-course": "Course Preset",
    "label-interval-short": "Cooldown:",
    "label-window-short": "Reduced Rate:",
    "label-total-cd": "Total CD:",
    "edit-header": "Edit Course Rotation Stages",
    "btn-add-stage": "➕ Add Stage",
    "settings-title": "Notification Settings",
    "label-sound-type": "Alert Sound",
    "sound-coin": "Retro Arcade Coin 🌟 (Recommended)",
    "sound-chime": "Crystal Chime 🔔",
    "sound-beep": "Simple Beep 🛑",
    "sound-double-beep": "Double Beep ⏰",
    "sound-laser": "Sci-Fi Laser 🚀",
    "sound-silent": "Silent 🔇",
    "label-tts": "Text-to-Speech (TTS)",
    "label-flash": "Flash Screen on Finish",
    "label-volume": "Volume",
    "btn-sound-test": "Test Sound",
    "label-auto-sequence": "Auto Rotation Mode (Clear Time)",
    "label-clear-time-inline": "Clear: {time}s",
    "label-clear-time-edit": "Clear Time:",
    
    // Dynamic translations
    "status-cooldown": "Cooldown",
    "status-window": "Reduced Rate",
    "status-ready": "Normal Rate",
    "status-clearing": "Clearing",
    "tts-ready-suffix": "is ready",
    "tts-cooldown-suffix": "cooldown finished",
    "tts-clear-start": "starting clear",
    "tts-clear-end": "cleared, starting timer",
    "tts-test-complete": "Test sound completed",
    "edit-label-interval": "CD:",
    "edit-label-window": "Drop Win:",
    "edit-stage-name": "Stage Name",
    "edit-custom-time": "Custom",
    "prompt-new-course": "Enter new course name:",
    "prompt-default-course-name": "My Course",
    "confirm-delete-course": "Are you sure you want to delete course '{name}'?",
    "alert-last-course": "Cannot delete the last remaining course.",
    "pip-fail": "Failed to open Picture-in-Picture.\n- Ensure your browser supports it (Chrome 116+, Edge, etc.)\n- A user interaction is required for the first launch.",
    "unit-min": "m",
    "unit-sec": "s"
  }
};

// Web Audio API helper
const synth = {
  ctx: null,

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  },

  play(type, volumePercent) {
    try {
      this.init();
      if (type === 'silent') return;

      const vol = volumePercent / 100;
      const ctx = this.ctx;
      const now = ctx.currentTime;

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(vol, now);
      masterGain.connect(ctx.destination);

      if (type === 'beep') {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, now);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.connect(gain);
        gain.connect(masterGain);
        osc.start(now);
        osc.stop(now + 0.25);
      } 
      else if (type === 'double-beep') {
        const playSingle = (time) => {
          const osc = ctx.createOscillator();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(880, time);
          const gain = ctx.createGain();
          gain.gain.setValueAtTime(1, time);
          gain.gain.exponentialRampToValueAtTime(0.001, time + 0.1);
          osc.connect(gain);
          gain.connect(masterGain);
          osc.start(time);
          osc.stop(time + 0.1);
        };
        playSingle(now);
        playSingle(now + 0.15);
      } 
      else if (type === 'chime') {
        const notes = [523.25, 659.25, 783.99, 1046.50];
        notes.forEach((freq, idx) => {
          const noteTime = now + idx * 0.08;
          const osc = ctx.createOscillator();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, noteTime);
          const gain = ctx.createGain();
          gain.gain.setValueAtTime(0.5, noteTime);
          gain.gain.exponentialRampToValueAtTime(0.001, noteTime + 0.8);
          osc.connect(gain);
          gain.connect(masterGain);
          osc.start(noteTime);
          osc.stop(noteTime + 0.8);
        });
      } 
      else if (type === 'coin') {
        const osc = ctx.createOscillator();
        osc.type = 'square';
        osc.frequency.setValueAtTime(987.77, now);
        osc.frequency.setValueAtTime(1318.51, now + 0.08);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.4, now);
        gain.gain.setValueAtTime(0.4, now + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        osc.connect(gain);
        gain.connect(masterGain);
        osc.start(now);
        osc.stop(now + 0.35);
      }
      else if (type === 'laser') {
        const osc = ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(1500, now);
        osc.frequency.exponentialRampToValueAtTime(150, now + 0.3);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.4, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        osc.connect(gain);
        gain.connect(masterGain);
        osc.start(now);
        osc.stop(now + 0.3);
      }
    } catch (e) {
      console.error("Audio playback error:", e);
    }
  },

  speak(text, lang = 'ja') {
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang === 'ja' ? 'ja-JP' : 'en-US';
        utterance.rate = 1.15;
        window.speechSynthesis.speak(utterance);
      } catch (e) {
        console.error("Speech Synthesis error:", e);
      }
    }
  }
};

// Local translation getter
function t(key) {
  const lang = state.language || 'ja';
  return (translations[lang] && translations[lang][key]) || key;
}

// Application State
let state = {
  language: '', // Onboarding trigger
  theme: 'dark',
  layout: 'list',
  courses: [],
  activeCourseId: '',
  globalInterval: 15, // Drop Cooldown (Minutes) - Default 15
  globalWindow: 45, // Drop Window (Minutes) - Default 45
  volume: 50,
  soundType: 'coin',
  ttsEnabled: true,
  flashEnabled: true,
  autoSequenceEnabled: false
};

// Running Timers state
// Format: { "courseId::stageId": { endTime, cooldownEndTime, intervalSeconds, windowSeconds } }
let activeTimers = {};
let activeClearTimer = null; // Format: { stageId, endTime, totalSeconds }

let activeFocusIndex = 0;
let isEditMode = false;
let pipWindow = null;
let isTogglingPip = false;

// Default initial courses (Corrected 10-stages rotation based on namoratow.com/tracker)
const defaultCourses = [
  {
    id: "course-default",
    name: "標準ルート (Default)",
    stages: [
      { id: "s1", name: "Normal 1-1", customInterval: null, customWindow: null, clearTime: 20 },
      { id: "s2", name: "Normal 1-4", customInterval: null, customWindow: null, clearTime: 40 },
      { id: "s3", name: "Normal 1-8", customInterval: null, customWindow: null, clearTime: 60 },
      { id: "s4", name: "Normal 2-3", customInterval: null, customWindow: null, clearTime: 80 },
      { id: "s5", name: "Normal 2-8", customInterval: null, customWindow: null, clearTime: 100 },
      { id: "s6", name: "Normal 3-8", customInterval: null, customWindow: null, clearTime: 120 },
      { id: "s7", name: "Nightmare 1-9", customInterval: null, customWindow: null, clearTime: 140 },
      { id: "s8", name: "Nightmare 3-5", customInterval: null, customWindow: null, clearTime: 160 },
      { id: "s9", name: "Hell 2-5", customInterval: null, customWindow: null, clearTime: 180 },
      { id: "s10", name: "Torment 1-3", customInterval: null, customWindow: null, clearTime: 200 }
    ]
  }
];

// DOM elements cache
let dom = {};

function initDOMElements(doc = document) {
  dom = {
    mainWindow: doc.getElementById('main-window'),
    timerContainer: doc.getElementById('timer-app-container'),
    pipPlaceholder: doc.getElementById('pip-placeholder'),
    btnPip: doc.getElementById('btn-pip'),
    btnRestorePip: doc.getElementById('btn-restore-pip'),
    btnEditMode: doc.getElementById('btn-edit-mode'),
    selectCourse: doc.getElementById('select-course'),
    btnNewCourse: doc.getElementById('btn-new-course'),
    btnRenameCourse: doc.getElementById('btn-rename-course'),
    btnDeleteCourse: doc.getElementById('btn-delete-course'),
    globalInterval: doc.getElementById('global-interval'),
    globalWindow: doc.getElementById('global-window'),

    timersView: doc.getElementById('timers-view'),
    editView: doc.getElementById('edit-view'),
    editStagesContainer: doc.getElementById('edit-stages-container'),
    btnAddStage: doc.getElementById('btn-add-stage'),
    selectSound: doc.getElementById('select-sound'),
    chkTts: doc.getElementById('chk-tts'),
    chkFlash: doc.getElementById('chk-flash'),
    chkAutoSequence: doc.getElementById('chk-auto-sequence'),
    volumeSlider: doc.getElementById('volume-slider'),
    volumeValue: doc.getElementById('volume-value'),
    btnSoundTest: doc.getElementById('btn-sound-test'),
    screenFlash: doc.getElementById('screen-flash'),
    
    // Theme, lang, layout buttons
    btnLangToggle: doc.getElementById('btn-lang-toggle'),
    btnThemeToggle: doc.getElementById('btn-theme-toggle'),
    btnLayoutToggle: doc.getElementById('btn-layout-toggle'),
    
    // Language Modal
    langModal: doc.getElementById('lang-modal'),
    btnLangJa: doc.getElementById('btn-lang-ja'),
    btnLangEn: doc.getElementById('btn-lang-en')
  };
}

// State persist
function loadState() {
  try {
    const saved = localStorage.getItem('tbh_timer_v2_state');
    if (saved) {
      state = JSON.parse(saved);
      // Backward compatibility fixes / migration to new game defaults (12m -> 15m, 36m -> 45m)
      if (state.globalInterval === undefined || state.globalInterval === 9 || state.globalInterval === 12) state.globalInterval = 15;
      if (state.globalWindow === undefined || state.globalWindow === 27 || state.globalWindow === 36) state.globalWindow = 45;
      if (!state.theme) state.theme = 'dark';
      if (!state.layout) state.layout = 'list';
      if (state.language === undefined) state.language = '';
      if (state.autoSequenceEnabled === undefined) state.autoSequenceEnabled = false;
      
      // Migrate legacy stage properties (customTime -> customInterval)
      state.courses.forEach(course => {
        course.stages.forEach(stage => {
          if (stage.customTime !== undefined) {
            stage.customInterval = stage.customTime;
            stage.customWindow = null;
            delete stage.customTime;
          }
          if (stage.customInterval === undefined) stage.customInterval = null;
          if (stage.customWindow === undefined) stage.customWindow = null;
          if (stage.clearTime === undefined) stage.clearTime = null;
        });
      });

      // Migrate standard route if it's the old 4 stages or old 10-stage name list or has missing clear times
      const defaultCourseObj = state.courses.find(c => c.id === 'course-default');
      if (defaultCourseObj) {
        const needsUpdate = defaultCourseObj.stages.length !== 10 || 
                            !defaultCourseObj.stages[0].name.includes('Lv01') ||
                            defaultCourseObj.stages[0].clearTime !== 20 ||
                            defaultCourseObj.stages[0].name === 'Stage 1-1';
        if (needsUpdate) {
          defaultCourseObj.stages = JSON.parse(JSON.stringify(defaultCourses[0].stages));
          defaultCourseObj.name = "標準ルート (Default)";
        }
      }
      saveState();
    } else {
      // Setup default state
      state = {
        language: '', // trigger onboarding modal
        theme: 'dark',
        layout: 'list',
        courses: JSON.parse(JSON.stringify(defaultCourses)),
        activeCourseId: 'course-default',
        globalInterval: 15,
        globalWindow: 45,
        volume: 50,
        soundType: 'coin',
        ttsEnabled: true,
        flashEnabled: true,
        autoSequenceEnabled: false
      };
      saveState();
    }

    // Load active timers
    const savedTimers = localStorage.getItem('tbh_active_v2_timers');
    if (savedTimers) {
      const parsed = JSON.parse(savedTimers);
      const now = Date.now();
      for (const key in parsed) {
        if (parsed[key].endTime > now) {
          activeTimers[key] = parsed[key];
        }
      }
    }

    // Load active clear timer
    const savedClearTimer = localStorage.getItem('tbh_active_clear_timer');
    if (savedClearTimer) {
      const parsed = JSON.parse(savedClearTimer);
      if (parsed && parsed.endTime > Date.now()) {
        activeClearTimer = parsed;
      }
    }
  } catch (e) {
    console.error("State loading error:", e);
    state.language = '';
  }
}

function saveState() {
  localStorage.setItem('tbh_timer_v2_state', JSON.stringify(state));
  localStorage.setItem('tbh_active_v2_timers', JSON.stringify(activeTimers));
  if (activeClearTimer) {
    localStorage.setItem('tbh_active_clear_timer', JSON.stringify(activeClearTimer));
  } else {
    localStorage.removeItem('tbh_active_clear_timer');
  }
}

function getActiveCourse() {
  return state.courses.find(c => c.id === state.activeCourseId) || state.courses[0];
}

// Translations applier
function applyLanguage() {
  const root = pipWindow ? pipWindow.document : document;
  const elements = root.querySelectorAll('[data-i18n]');
  elements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });

  // HTML page title
  document.title = state.language === 'ja' ? 'TBH周回チェストトラッカー' : 'TBH Chest Rotation Tracker';
  if (pipWindow) {
    pipWindow.document.title = document.title;
  }

  // Lang button text
  const btnLang = root.getElementById('btn-lang-toggle');
  if (btnLang) {
    btnLang.textContent = state.language === 'ja' ? '🌐 JA' : '🌐 EN';
  }
}

// Theme applier
function applyTheme() {
  const mainBody = document.body;

  if (state.theme === 'light') {
    mainBody.classList.add('light-theme');
    mainBody.classList.remove('dark-theme');
  } else {
    mainBody.classList.add('dark-theme');
    mainBody.classList.remove('light-theme');
  }

  if (pipWindow) {
    const pipBody = pipWindow.document.body;
    if (state.theme === 'light') {
      pipBody.classList.add('light-theme');
      pipBody.classList.remove('dark-theme');
    } else {
      pipBody.classList.add('dark-theme');
      pipBody.classList.remove('light-theme');
    }
    pipBody.style.backgroundColor = getComputedStyle(mainBody).backgroundColor;
    pipBody.style.color = getComputedStyle(mainBody).color;
  }

  const root = pipWindow ? pipWindow.document : document;
  const btnTheme = root.getElementById('btn-theme-toggle');
  if (btnTheme) {
    btnTheme.textContent = state.theme === 'light' ? '☀️' : '🌙';
  }
}

// Layout applier
function applyLayout() {
  if (isEditMode) return;
  
  const root = pipWindow ? pipWindow.document : document;
  const view = root.getElementById('timers-view');
  if (!view) return;

  if (state.layout === 'grid') {
    view.classList.remove('layout-list');
    view.classList.add('layout-grid');
  } else {
    view.classList.remove('layout-grid');
    view.classList.add('layout-list');
  }

  const btnLayout = root.getElementById('btn-layout-toggle');
  if (btnLayout) {
    btnLayout.textContent = state.layout === 'grid' ? '📱' : '📊';
  }
}


// Render course presets dropdown
function renderCourseSelect() {
  dom.selectCourse.innerHTML = '';
  state.courses.forEach(course => {
    const opt = document.createElement('option');
    opt.value = course.id;
    opt.textContent = course.name;
    opt.selected = (course.id === state.activeCourseId);
    dom.selectCourse.appendChild(opt);
  });
}

// Starts the dual-phase timer
function startTimerForStage(stageId) {
  const course = getActiveCourse();
  const stage = course.stages.find(s => s.id === stageId);
  if (!stage) return;

  const timerKey = `${course.id}::${stageId}`;

  // Time calculations (seconds)
  let intervalSec = state.globalInterval * 60;
  let windowSec = state.globalWindow * 60;

  if (stage.customInterval !== null) {
    intervalSec = stage.customInterval;
  }
  if (stage.customWindow !== null) {
    windowSec = stage.customWindow;
  }

  // Cooldown is intervalSec. Probability window lasts for windowSec total from drop.
  windowSec = Math.max(windowSec, intervalSec);

  const now = Date.now();
  const endTime = now + (windowSec * 1000); 
  const cooldownEndTime = now + (intervalSec * 1000); 

  activeTimers[timerKey] = {
    endTime: endTime,
    cooldownEndTime: cooldownEndTime,
    intervalSeconds: intervalSec,
    windowSeconds: windowSec,
    cooldownNotified: false
  };

  saveState();
  renderTimers();
}

function startClearTimerForStage(stageId) {
  const course = getActiveCourse();
  const stage = course.stages.find(s => s.id === stageId);
  if (!stage) return;

  if (stage.clearTime !== undefined && stage.clearTime !== null && stage.clearTime > 0) {
    const now = Date.now();
    activeClearTimer = {
      stageId: stageId,
      endTime: now + (stage.clearTime * 1000),
      totalSeconds: stage.clearTime
    };
    saveState();

    if (state.ttsEnabled) {
      const startMsg = `${stage.name}${t("tts-clear-start")}`;
      synth.speak(startMsg, state.language);
    }
  } else {
    startTimerForStage(stageId);
  }
  renderTimers();
}

function resetTimerForStage(stageId) {
  const course = getActiveCourse();
  const timerKey = `${course.id}::${stageId}`;
  
  if (activeTimers[timerKey]) {
    delete activeTimers[timerKey];
  }

  if (activeClearTimer && activeClearTimer.stageId === stageId) {
    activeClearTimer = null;
  }
  
  saveState();
  renderTimers();
}

function notifyTimerFinish(stageName, isCooldownEnd = false) {
  synth.play(state.soundType, state.volume);
  if (state.ttsEnabled) {
    setTimeout(() => {
      const suffixKey = isCooldownEnd ? "tts-cooldown-suffix" : "tts-ready-suffix";
      const suffix = t(suffixKey);
      synth.speak(`${stageName} ${suffix}`, state.language);
    }, 450);
  }

  if (state.flashEnabled) {
    const activePipWindow = mainWindowRef.documentPictureInPicture && mainWindowRef.documentPictureInPicture.window;
    const root = activePipWindow ? activePipWindow.document : document;
    const flashEl = root.getElementById('screen-flash');
    if (flashEl) {
      flashEl.classList.remove('flash-active');
      void flashEl.offsetWidth; // Trigger layout reflow
      flashEl.classList.add('flash-active');
    }
  }
}

// Render active timers list
function renderTimers() {
  const course = getActiveCourse();
  if (!course) return;

  dom.timersView.innerHTML = '';

  if (course.stages.length === 0) {
    dom.timersView.innerHTML = `
      <div style="text-align: center; padding: 30px; color: var(--text-secondary);">
        ${state.language === 'ja' ? 'ステージが登録されていません。<br>右上「編集」からステージを追加してください。' : 'No stages configured.<br>Click "Edit" in the top right to add stages.'}
      </div>
    `;
    return;
  }

  if (activeFocusIndex >= course.stages.length) {
    activeFocusIndex = 0;
  }

  const now = Date.now();

  course.stages.forEach((stage, index) => {
    const timerKey = `${course.id}::${stage.id}`;
    const timer = activeTimers[timerKey];
    
    let phase = 'ready'; // 'cooldown' or 'window' or 'ready' or 'clearing'
    let secondsLeft = 0;
    let progressRatio = 0;

    if (activeClearTimer && activeClearTimer.stageId === stage.id) {
      phase = 'clearing';
      secondsLeft = Math.max(0, Math.ceil((activeClearTimer.endTime - now) / 1000));
      progressRatio = activeClearTimer.totalSeconds > 0 ? (secondsLeft / activeClearTimer.totalSeconds) : 0;
    } else if (timer) {
      // Support backward compatibility for legacy active timer keys
      const cooldownEndTime = timer.cooldownEndTime !== undefined ? timer.cooldownEndTime : timer.windowStartTime;

      if (now < cooldownEndTime) {
        // Phase 1: Cooldown (確定CD中)
        phase = 'cooldown';
        secondsLeft = Math.max(0, Math.ceil((cooldownEndTime - now) / 1000));
        progressRatio = timer.intervalSeconds > 0 ? (secondsLeft / timer.intervalSeconds) : 0;
      } else if (now < timer.endTime) {
        // Phase 2: Window (確率低下中)
        phase = 'window';
        secondsLeft = Math.max(0, Math.ceil((timer.endTime - now) / 1000));
        const windowPhaseDuration = timer.windowSeconds - timer.intervalSeconds;
        progressRatio = windowPhaseDuration > 0 ? (secondsLeft / windowPhaseDuration) : 0;
      } else {
        // Expired (completed)
        delete activeTimers[timerKey];
        saveState();
      }
    }

    const row = document.createElement('div');
    row.className = `stage-row phase-${phase} ${index === activeFocusIndex ? 'active-focus' : ''}`;
    row.dataset.index = index;
    row.dataset.stageId = stage.id;

    // Progress background
    const progressEl = document.createElement('div');
    progressEl.className = 'stage-progress';
    if (phase !== 'ready') {
      progressEl.style.transform = `scaleX(${progressRatio})`;
      progressEl.style.transition = 'transform 1s linear';
    } else {
      progressEl.style.transform = 'scaleX(0)';
      progressEl.style.transition = 'none';
    }
    row.appendChild(progressEl);

    // Left info
    const leftInfo = document.createElement('div');
    leftInfo.className = 'stage-left-info';

    const shortcut = document.createElement('span');
    shortcut.className = 'shortcut-indicator';
    shortcut.textContent = index < 9 ? (index + 1) : '';
    leftInfo.appendChild(shortcut);

    const triggerBtn = document.createElement('button');
    triggerBtn.className = 'stage-btn-trigger';
    triggerBtn.textContent = stage.name;
    
    // Parse difficulty from stage name using regex (Normal, Nightmare, Hell, Torment)
    const nameLower = stage.name.toLowerCase();
    if (/normal|ノーマル/i.test(nameLower)) {
      triggerBtn.classList.add('diff-normal');
    } else if (/nightmare|ナイトメア/i.test(nameLower)) {
      triggerBtn.classList.add('diff-nightmare');
    } else if (/hell|ヘル/i.test(nameLower)) {
      triggerBtn.classList.add('diff-hell');
    } else if (/torment|トーメント/i.test(nameLower)) {
      triggerBtn.classList.add('diff-torment');
    }
    
    // Set appropriate tooltip depending on timer phase
    let tip = t("btn-pip"); // fallback
    if (phase === 'clearing') tip = state.language === 'ja' ? "攻略中（クリックでキャンセル）" : "Clearing active (Click to cancel)";
    else if (phase === 'cooldown') tip = state.language === 'ja' ? "確定CD中（タップで再スタート）" : "Cooldown active (Click to restart)";
    else if (phase === 'window') tip = state.language === 'ja' ? "確率低下中（宝箱ドロップ時に押してリセット）" : "Reduced rate active (Click to reset on drop)";
    else tip = state.language === 'ja' ? "タイマーをスタート" : "Start timer";
    triggerBtn.title = tip;
    
    triggerBtn.onclick = (e) => {
      e.stopPropagation();
      synth.init();
      
      if (phase === 'clearing') {
        resetTimerForStage(stage.id);
      } else {
        if (state.autoSequenceEnabled) {
          startClearTimerForStage(stage.id);
        } else {
          startTimerForStage(stage.id);
          activeFocusIndex = (index + 1) % course.stages.length;
        }
      }
      renderTimers();
    };
    leftInfo.appendChild(triggerBtn);

    if (stage.clearTime !== undefined && stage.clearTime !== null && stage.clearTime > 0) {
      const clearTimeEl = document.createElement('span');
      clearTimeEl.className = 'stage-clear-time-display';
      const labelTpl = t("label-clear-time-inline");
      clearTimeEl.textContent = labelTpl.replace("{time}", stage.clearTime);
      clearTimeEl.title = state.language === 'ja' ? `クリア時間: ${stage.clearTime}秒` : `Clear time: ${stage.clearTime}s`;
      leftInfo.appendChild(clearTimeEl);
    }

    row.appendChild(leftInfo);

    // Right details (timer countdowns)
    const rightInfo = document.createElement('div');
    rightInfo.className = 'stage-right';

    const timerWrapper = document.createElement('div');
    timerWrapper.className = 'timer-wrapper-block';

    const display = document.createElement('div');
    const phaseLabel = document.createElement('span');
    phaseLabel.className = `timer-phase-status phase-${phase}`;

    if (phase === 'cooldown') {
      display.className = 'timer-display phase-cd';
      const m = Math.floor(secondsLeft / 60).toString().padStart(2, '0');
      const s = (secondsLeft % 60).toString().padStart(2, '0');
      display.textContent = `${m}:${s}`;
      phaseLabel.textContent = t("status-cooldown");
    } else if (phase === 'window') {
      display.className = 'timer-display phase-win';
      const m = Math.floor(secondsLeft / 60).toString().padStart(2, '0');
      const s = (secondsLeft % 60).toString().padStart(2, '0');
      display.textContent = `${m}:${s}`;
      phaseLabel.textContent = t("status-window");
    } else {
      display.className = 'timer-display ready';
      display.textContent = 'GO!';
      phaseLabel.textContent = t("status-ready");
    }

    timerWrapper.appendChild(display);
    timerWrapper.appendChild(phaseLabel);
    rightInfo.appendChild(timerWrapper);

    const resetBtn = document.createElement('button');
    resetBtn.className = 'btn-reset';
    resetBtn.textContent = state.language === 'ja' ? 'リセット' : 'Reset';
    resetBtn.onclick = (e) => {
      e.stopPropagation();
      resetTimerForStage(stage.id);
    };
    rightInfo.appendChild(resetBtn);

    row.appendChild(rightInfo);

    // Clicking anywhere on the row card sets the focus index to it
    row.onclick = () => {
      activeFocusIndex = index;
      renderTimers();
    };

    dom.timersView.appendChild(row);
  });
}

// Render stage edit list
function renderEditStages() {
  const course = getActiveCourse();
  if (!course) return;

  dom.editStagesContainer.innerHTML = '';

  course.stages.forEach((stage, index) => {
    const row = document.createElement('div');
    row.className = 'edit-row';
    row.dataset.id = stage.id;
    row.dataset.index = index;

    const upDisabled = index === 0 ? 'disabled' : '';
    const downDisabled = index === course.stages.length - 1 ? 'disabled' : '';

    const hasCustom = stage.customInterval !== null || stage.customWindow !== null;
    
    // Interval custom default (falls back to current global input)
    let intMin = state.globalInterval;
    let intSec = 0;
    if (stage.customInterval !== null) {
      intMin = Math.floor(stage.customInterval / 60);
      intSec = stage.customInterval % 60;
    }
    
    // Window custom default (falls back to current global input)
    let winMin = state.globalWindow;
    let winSec = 0;
    if (stage.customWindow !== null) {
      winMin = Math.floor(stage.customWindow / 60);
      winSec = stage.customWindow % 60;
    }

    row.innerHTML = `
      <div class="edit-row-top">
        <span class="drag-handle" title="Drag to reorder">☰</span>
        <input type="text" class="input-stage-name" value="${stage.name}" placeholder="${t('edit-stage-name')}" maxlength="10">
        
        <div class="clear-time-group" title="${state.language === 'ja' ? 'ステージクリア時間（秒）' : 'Stage clear time (seconds)'}">
          <span class="clear-time-label">${t('label-clear-time-edit')}</span>
          <input type="number" class="input-clear-time" value="${stage.clearTime !== null && stage.clearTime !== undefined ? stage.clearTime : ''}" placeholder="${state.language === 'ja' ? '秒' : 'sec'}" min="0" max="9999">
        </div>

        <label class="custom-time-toggle">
          <input type="checkbox" class="chk-custom-time" ${hasCustom ? 'checked' : ''}> ${t('edit-custom-time')}
        </label>
        
        <div class="edit-row-actions">
          <button class="btn-row-action btn-row-up" ${upDisabled} title="Move Up">▲</button>
          <button class="btn-row-action btn-row-down" ${downDisabled} title="Move Down">▼</button>
          <button class="btn-row-action btn-row-delete" title="Delete Stage">❌</button>
        </div>
      </div>
      
      <div class="custom-time-inputs ${hasCustom ? '' : 'disabled'}">
        <div class="time-field-row">
          <span>${t('edit-label-interval')}</span>
          <input type="number" class="input-stage-time min-interval" min="0" max="120" value="${intMin}"> ${t('unit-min')}
          <input type="number" class="input-stage-time sec-interval" min="0" max="59" value="${intSec}"> ${t('unit-sec')}
        </div>
        <div class="time-field-row">
          <span>${t('edit-label-window')}</span>
          <input type="number" class="input-stage-time min-window" min="0" max="120" value="${winMin}"> ${t('unit-min')}
          <input type="number" class="input-stage-time sec-window" min="0" max="59" value="${winSec}"> ${t('unit-sec')}
        </div>
      </div>
    `;

    // Checkbox toggle handler
    const chk = row.querySelector('.chk-custom-time');
    const timeInputs = row.querySelector('.custom-time-inputs');
    chk.onchange = (e) => {
      if (e.target.checked) {
        timeInputs.classList.remove('disabled');
      } else {
        timeInputs.classList.add('disabled');
      }
    };

    row.querySelector('.btn-row-up').onclick = () => swapStages(index, index - 1);
    row.querySelector('.btn-row-down').onclick = () => swapStages(index, index + 1);
    row.querySelector('.btn-row-delete').onclick = () => deleteStage(index);

    dom.editStagesContainer.appendChild(row);
  });
}

function swapStages(idx1, idx2) {
  const course = getActiveCourse();
  if (!course) return;
  const temp = course.stages[idx1];
  course.stages[idx1] = course.stages[idx2];
  course.stages[idx2] = temp;
  renderEditStages();
}

function deleteStage(idx) {
  const course = getActiveCourse();
  if (!course) return;
  course.stages.splice(idx, 1);
  renderEditStages();
}

// Toggle edit mode and normal mode
function toggleEditMode() {
  if (isEditMode) {
    const course = getActiveCourse();
    if (course) {
      const rows = dom.editStagesContainer.querySelectorAll('.edit-row');
      const updatedStages = [];

      rows.forEach(row => {
        const id = row.dataset.id;
        const nameInput = row.querySelector('.input-stage-name');
        const chkCustom = row.querySelector('.chk-custom-time');
        const minInt = row.querySelector('.min-interval');
        const secInt = row.querySelector('.sec-interval');
        const minWin = row.querySelector('.min-window');
        const secWin = row.querySelector('.sec-window');
        const clearTimeInput = row.querySelector('.input-clear-time');

        const name = nameInput.value.trim() || "無題";
        let customInterval = null;
        let customWindow = null;

        if (chkCustom.checked) {
          const minsI = parseInt(minInt.value) || 0;
          const secsI = parseInt(secInt.value) || 0;
          customInterval = (minsI * 60) + secsI;

          const minsW = parseInt(minWin.value) || 0;
          const secsW = parseInt(secWin.value) || 0;
          customWindow = (minsW * 60) + secsW;

          // Prevent 0 timers
          if (customInterval + customWindow <= 0) {
            customInterval = 1;
            customWindow = 0;
          }
        }

        const clearTimeVal = parseInt(clearTimeInput.value);
        const clearTime = (!isNaN(clearTimeVal) && clearTimeVal >= 0) ? clearTimeVal : null;

        updatedStages.push({
          id: id,
          name: name,
          customInterval: customInterval,
          customWindow: customWindow,
          clearTime: clearTime
        });
      });

      course.stages = updatedStages;
      saveState();
    }

    // Toggle forms visibility
    dom.editView.classList.add('hidden');
    dom.timersView.classList.remove('hidden');
    dom.btnEditMode.classList.remove('active');
    dom.btnEditMode.querySelector('.edit-text').textContent = t('btn-edit');
    
    dom.selectCourse.disabled = false;
    dom.btnNewCourse.disabled = false;
    dom.btnRenameCourse.disabled = false;
    dom.btnDeleteCourse.disabled = false;
    dom.globalInterval.disabled = false;
    dom.globalWindow.disabled = false;
    
    isEditMode = false;
    applyLayout();
    renderTimers();
  } else {
    dom.timersView.classList.add('hidden');
    dom.editView.classList.remove('hidden');
    dom.btnEditMode.classList.add('active');
    dom.btnEditMode.querySelector('.edit-text').textContent = t('btn-done');
    
    dom.selectCourse.disabled = true;
    dom.btnNewCourse.disabled = true;
    dom.btnRenameCourse.disabled = true;
    dom.btnDeleteCourse.disabled = true;
    dom.globalInterval.disabled = true;
    dom.globalWindow.disabled = true;

    isEditMode = true;
    renderEditStages();
  }
}

function addNewStage() {
  const course = getActiveCourse();
  if (!course) return;

  const newId = 'stage_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
  course.stages.push({
    id: newId,
    name: 'Normal 1-1',
    customInterval: null,
    customWindow: null,
    clearTime: null
  });

  renderEditStages();
  
  setTimeout(() => {
    dom.editStagesContainer.scrollTop = dom.editStagesContainer.scrollHeight;
  }, 50);
}

function createNewCourse() {
  const promptText = t("prompt-new-course");
  const defaultVal = `${t("prompt-default-course-name")} ${state.courses.length + 1}`;
  const name = prompt(promptText, defaultVal);
  if (!name || !name.trim()) return;

  const newId = 'course_' + Date.now();
  const newCourse = {
    id: newId,
    name: name.trim(),
    stages: [
      { id: 's_' + Date.now() + '_1', name: 'Normal 1-1', customInterval: null, customWindow: null, clearTime: null }
    ]
  };

  state.courses.push(newCourse);
  state.activeCourseId = newId;
  activeFocusIndex = 0;
  
  saveState();
  renderCourseSelect();
  renderTimers();
  
  if (!isEditMode) {
    toggleEditMode();
  }
}

function renameCurrentCourse() {
  const course = getActiveCourse();
  if (!course) return;

  const promptText = t("prompt-new-course");
  const newName = prompt(promptText, course.name);
  if (!newName || !newName.trim() || newName === course.name) return;

  course.name = newName.trim();
  saveState();
  renderCourseSelect();
}

function deleteCurrentCourse() {
  if (state.courses.length <= 1) {
    alert(t("alert-last-course"));
    return;
  }

  const course = getActiveCourse();
  if (!course) return;

  const confirmText = t("confirm-delete-course").replace('{name}', course.name);
  if (!confirm(confirmText)) {
    return;
  }

  course.stages.forEach(stage => {
    delete activeTimers[`${course.id}::${stage.id}`];
  });

  state.courses = state.courses.filter(c => c.id !== course.id);
  state.activeCourseId = state.courses[0].id;
  activeFocusIndex = 0;

  saveState();
  renderCourseSelect();
  renderTimers();
}

// Animation tick updates
function tickTimers() {
  if (isEditMode) return;

  const now = Date.now();
  let stateChanged = false;

  // Check active stage clear countdown
  if (activeClearTimer) {
    if (now >= activeClearTimer.endTime) {
      const clearedStageId = activeClearTimer.stageId;
      activeClearTimer = null;
      stateChanged = true;

      // Start the definite CD timer for the cleared stage
      startTimerForStage(clearedStageId);

      // Notify clear complete
      const course = getActiveCourse();
      const targetStage = course.stages.find(s => s.id === clearedStageId);
      const stageName = targetStage ? targetStage.name : "Stage";

      synth.play(state.soundType, state.volume);
      if (state.ttsEnabled) {
        setTimeout(() => {
          synth.speak(`${stageName}${t("tts-clear-end")}`, state.language);
        }, 450);
      }

      if (state.flashEnabled) {
        const activePipWindow = mainWindowRef.documentPictureInPicture && mainWindowRef.documentPictureInPicture.window;
        const root = activePipWindow ? activePipWindow.document : document;
        const flashEl = root.getElementById('screen-flash');
        if (flashEl) {
          flashEl.classList.remove('flash-active');
          void flashEl.offsetWidth; // Trigger layout reflow
          flashEl.classList.add('flash-active');
        }
      }

      // Advance focus and start clear timer for next stage in sequence
      if (course.stages.length > 0) {
        const currentIndex = course.stages.findIndex(s => s.id === clearedStageId);
        const nextIndex = (currentIndex + 1) % course.stages.length;
        const nextStage = course.stages[nextIndex];
        
        activeFocusIndex = nextIndex;
        
        if (state.autoSequenceEnabled) {
          setTimeout(() => {
            startClearTimerForStage(nextStage.id);
          }, 100);
        }
      }
    }
  }
  
  for (const timerKey in activeTimers) {
    const timer = activeTimers[timerKey];
    
    // Check for cooldown finish notification
    if (now >= timer.cooldownEndTime && !timer.cooldownNotified) {
      const [courseId, stageId] = timerKey.split('::');
      const targetCourse = state.courses.find(c => c.id === courseId);
      const targetStage = targetCourse ? targetCourse.stages.find(s => s.id === stageId) : null;
      const stageName = targetStage ? targetStage.name : "Stage";
      
      notifyTimerFinish(stageName, true);
      timer.cooldownNotified = true;
      stateChanged = true;
    }

    // Check for final window finish notification
    if (now >= timer.endTime) {
      const [courseId, stageId] = timerKey.split('::');
      const targetCourse = state.courses.find(c => c.id === courseId);
      const targetStage = targetCourse ? targetCourse.stages.find(s => s.id === stageId) : null;
      const stageName = targetStage ? targetStage.name : "Stage";
      
      notifyTimerFinish(stageName, false);
      delete activeTimers[timerKey];
      stateChanged = true;
    }
  }

  if (stateChanged) {
    saveState();
  }

  renderTimers();
}

// Keyboard input actions
function handleKeyDown(e) {
  const activeEl = (pipWindow ? pipWindow.document : document).activeElement;
  if (activeEl && (
      activeEl.tagName === 'INPUT' || 
      activeEl.tagName === 'SELECT' || 
      activeEl.tagName === 'TEXTAREA' || 
      activeEl.isContentEditable
  )) {
    return;
  }

  const key = e.key;

  if (key === ' ' || key === 'Spacebar' || key === 'Enter') {
    e.preventDefault();
    synth.init();
    
    const course = getActiveCourse();
    if (!course || course.stages.length === 0) return;
    
    const activeStage = course.stages[activeFocusIndex];
    if (state.autoSequenceEnabled) {
      startClearTimerForStage(activeStage.id);
    } else {
      startTimerForStage(activeStage.id);
      activeFocusIndex = (activeFocusIndex + 1) % course.stages.length;
    }
    renderTimers();
  }
  
  if (key >= '1' && key <= '9') {
    const index = parseInt(key) - 1;
    const course = getActiveCourse();
    if (course && course.stages[index]) {
      e.preventDefault();
      synth.init();
      if (state.autoSequenceEnabled) {
        startClearTimerForStage(course.stages[index].id);
      } else {
        startTimerForStage(course.stages[index].id);
        activeFocusIndex = (index + 1) % course.stages.length;
      }
      renderTimers();
    }
  }
}

// PiP window management
async function togglePip() {
  if (isTogglingPip) return;
  isTogglingPip = true;

  const activePipWindow = mainWindowRef.documentPictureInPicture && mainWindowRef.documentPictureInPicture.window;
  if (activePipWindow) {
    try {
      activePipWindow.close();
    } catch (e) {
      console.error("Error closing PiP:", e);
    } finally {
      setTimeout(() => {
        isTogglingPip = false;
      }, 500);
    }
    return;
  }

  try {
    const pipWin = await mainWindowRef.documentPictureInPicture.requestWindow({
      width: 380,
      height: 520,
    });

    pipWindow = pipWin;

    copyStylesToPip(pipWin);

    pipWin.document.body.appendChild(dom.timerContainer);
    dom.pipPlaceholder.classList.remove('hidden');

    pipWin.addEventListener('keydown', handleKeyDown);

    pipWin.addEventListener('pagehide', () => {
      isTogglingPip = true; // Set guard on close/exit transition
      // Run in main thread event loop to safely restore DOM node and prevent context-discarded errors
      setTimeout(() => {
        try {
          const mainWindow = document.getElementById('main-window');
          const timerContainer = dom.timerContainer; // Use cached DOM reference!
          const pipPlaceholder = document.getElementById('pip-placeholder');
          
          if (mainWindow && timerContainer) {
            mainWindow.appendChild(timerContainer);
          }
          if (pipPlaceholder) {
            pipPlaceholder.classList.add('hidden');
          }
          
          pipWindow = null;

          // Re-query and re-bind event listeners for the main document context
          initDOMElements(document);
          bindDOMEvents();
          
          applyTheme();
          applyLayout();
          applyLanguage();
          renderTimers();
          window.focus();
        } catch (e) {
          console.error("Error restoring after PiP close:", e);
        } finally {
          // Release guard after transition completes
          setTimeout(() => {
            isTogglingPip = false;
          }, 300);
        }
      }, 0);
    });

    // Re-query and re-bind event listeners for the PiP window context
    initDOMElements(pipWin.document);
    bindDOMEvents();
    
    applyTheme();
    applyLayout();
    applyLanguage();
    renderTimers();

  } catch (error) {
    console.error("PiP start error:", error);
    alert(t("pip-fail"));
  } finally {
    setTimeout(() => {
      isTogglingPip = false;
    }, 500);
  }
}

function copyStylesToPip(pipWin) {
  Array.from(document.styleSheets).forEach((styleSheet) => {
    try {
      if (styleSheet.cssRules) {
        const styleEl = pipWin.document.createElement('style');
        for (const rule of styleSheet.cssRules) {
          styleEl.appendChild(pipWin.document.createTextNode(rule.cssText));
        }
        pipWin.document.head.appendChild(styleEl);
      } else if (styleSheet.href) {
        const linkEl = pipWin.document.createElement('link');
        linkEl.rel = 'stylesheet';
        linkEl.href = styleSheet.href;
        pipWin.document.head.appendChild(linkEl);
      }
    } catch (e) {
      if (styleSheet.href) {
        const linkEl = pipWin.document.createElement('link');
        linkEl.rel = 'stylesheet';
        linkEl.href = styleSheet.href;
        pipWin.document.head.appendChild(linkEl);
      }
    }
  });

  pipWin.document.body.className = document.body.className;
  pipWin.document.body.style.backgroundColor = getComputedStyle(document.body).backgroundColor;
  pipWin.document.body.style.color = getComputedStyle(document.body).color;
  pipWin.document.body.style.margin = '0';
  pipWin.document.body.style.padding = '10px';
  pipWin.document.body.style.fontFamily = getComputedStyle(document.body).fontFamily;
  pipWin.document.body.style.overflowX = 'hidden';

  // Add dynamically synthesized screen-flash overlay container inside PiP window
  const flashEl = pipWin.document.createElement('div');
  flashEl.id = 'screen-flash';
  flashEl.className = 'screen-flash';
  pipWin.document.body.appendChild(flashEl);
}

// Bind all DOM control events
function bindDOMEvents() {
  // Course Selector
  dom.selectCourse.onchange = (e) => {
    state.activeCourseId = e.target.value;
    activeFocusIndex = 0;
    saveState();
    renderTimers();
  };

  dom.btnNewCourse.onclick = createNewCourse;
  dom.btnRenameCourse.onclick = renameCurrentCourse;
  dom.btnDeleteCourse.onclick = deleteCurrentCourse;

  // Global Interval (Minutes)
  dom.globalInterval.value = state.globalInterval;
  dom.globalInterval.oninput = (e) => {
    const val = parseInt(e.target.value);
    if (val >= 1) {
      state.globalInterval = val;
      saveState();
      renderTimers();
    }
  };

  // Global Window (Minutes)
  dom.globalWindow.value = state.globalWindow;
  dom.globalWindow.oninput = (e) => {
    const val = parseInt(e.target.value);
    if (val >= 0) {
      state.globalWindow = val;
      saveState();
      renderTimers();
    }
  };

  // Edit Mode toggle
  dom.btnEditMode.onclick = toggleEditMode;
  dom.btnAddStage.onclick = addNewStage;

  // Picture in Picture buttons
  if ('documentPictureInPicture' in mainWindowRef) {
    if (dom.btnPip) {
      dom.btnPip.classList.remove('hidden');
      dom.btnPip.onclick = togglePip;
    }
    if (dom.btnRestorePip) {
      dom.btnRestorePip.onclick = () => {
        const activePipWindow = mainWindowRef.documentPictureInPicture && mainWindowRef.documentPictureInPicture.window;
        if (activePipWindow) activePipWindow.close();
      };
    }
  } else {
    if (dom.btnPip) {
      dom.btnPip.classList.add('hidden');
    }
  }

  // Settings
  dom.selectSound.value = state.soundType;
  dom.selectSound.onchange = (e) => {
    state.soundType = e.target.value;
    saveState();
  };

  dom.chkTts.checked = state.ttsEnabled;
  dom.chkTts.onchange = (e) => {
    state.ttsEnabled = e.target.checked;
    saveState();
  };

  dom.chkFlash.checked = state.flashEnabled;
  dom.chkFlash.onchange = (e) => {
    state.flashEnabled = e.target.checked;
    saveState();
  };

  if (dom.chkAutoSequence) {
    dom.chkAutoSequence.checked = state.autoSequenceEnabled;
    dom.chkAutoSequence.onchange = (e) => {
      state.autoSequenceEnabled = e.target.checked;
      if (!state.autoSequenceEnabled && activeClearTimer) {
        activeClearTimer = null;
      }
      saveState();
      renderTimers();
    };
  }

  dom.volumeSlider.value = state.volume;
  dom.volumeValue.textContent = `${state.volume}%`;
  dom.volumeSlider.oninput = (e) => {
    state.volume = parseInt(e.target.value);
    dom.volumeValue.textContent = `${state.volume}%`;
    saveState();
  };

  dom.btnSoundTest.onclick = () => {
    synth.init();
    synth.play(state.soundType, state.volume);
    if (state.ttsEnabled) {
      setTimeout(() => {
        synth.speak(t("tts-test-complete"), state.language);
      }, 450);
    }
  };

  // Multi-language Toggle Click
  dom.btnLangToggle.onclick = () => {
    state.language = state.language === 'ja' ? 'en' : 'ja';
    saveState();
    applyLanguage();
    renderTimers();
    if (isEditMode) renderEditStages();
  };

  // Theme Toggle Click
  dom.btnThemeToggle.onclick = () => {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    saveState();
    applyTheme();
  };

  // Layout Toggle Click
  dom.btnLayoutToggle.onclick = () => {
    state.layout = state.layout === 'grid' ? 'list' : 'grid';
    saveState();
    applyLayout();
  };
  
  // Onboarding Language Modal Click Events
  if (dom.btnLangJa) {
    dom.btnLangJa.onclick = () => {
      state.language = 'ja';
      saveState();
      dom.langModal.classList.add('hidden');
      applyLanguage();
      renderTimers();
    };
  }
  
  if (dom.btnLangEn) {
    dom.btnLangEn.onclick = () => {
      state.language = 'en';
      saveState();
      dom.langModal.classList.add('hidden');
      applyLanguage();
      renderTimers();
    };
  }
}

// Initializer
window.addEventListener('DOMContentLoaded', () => {
  loadState();
  initDOMElements(document);
  bindDOMEvents();
  

  renderCourseSelect();
  applyTheme();
  applyLayout();
  
  // Check if first-use language modal onboarding is needed
  if (!state.language) {
    dom.langModal.classList.remove('hidden');
  } else {
    applyLanguage();
    renderTimers();
  }

  // Keyboard events
  window.addEventListener('keydown', handleKeyDown);

  // Background tick
  setInterval(tickTimers, 500);
});
