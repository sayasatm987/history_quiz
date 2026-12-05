'use strict';

(() => {
  // -------------------------------------------------------------------------
  // Bilingual RU / EN Dictionary
  // -------------------------------------------------------------------------
  const I18N = {
    ru: {
      skipToContent: 'Перейти к содержимому',
      navQuizzes: 'Викторины',
      navJoin: 'Войти по PIN',
      navCreate: 'Создать квиз',
      hubTitle: 'Библиотека викторин',
      hubLead: 'Импортируйте вопросы из документа Word, задавайте время на ответ и проводите одиночные тренировки или живые игры по коду комнаты.',
      btnCreateOrImport: 'Создать или загрузить Word',
      quickJoinHead: 'Живая игра по PIN',
      quickJoinSub: 'Введите шестизначный код с экрана ведущего и ваше имя.',
      labelPin: 'Код игры (PIN)',
      labelNickname: 'Имя участника',
      btnJoinGame: 'Подключиться',
      emptyQuizzesHead: 'Список викторин пока пуст',
      emptyQuizzesBody: 'Загрузите документ Word (.docx) с вопросами и галочкой у правильного ответа или соберите викторину вручную.',
      btnUploadFirstDocx: 'Загрузить файл Word',
      errorQuizzesHead: 'Не удалось загрузить список викторин',
      btnRetry: 'Повторить загрузку',
      btnUndo: 'Отменить',
      joinScreenTitle: 'Подключение к комнате',
      joinScreenLead: 'Присоединяйтесь с телефона или ноутбука к живой викторине ведущего.',
      btnEnterLobby: 'Войти в лобби',
      creatorTitle: 'Конструктор викторины',
      creatorLead: 'Импортируйте вопросы из файла Word (.docx) с отметкой ✓ у верного ответа или добавьте свои вопросы ниже.',
      btnResetDraft: 'Очистить черновик',
      btnSaveQuiz: 'Сохранить викторину',
      importWordHead: 'Импорт из файла Word (.docx)',
      importWordHint: 'Поддерживается формат нумерованных вопросов, где правильный вариант отмечен символом ✓, ✔ или +.',
      btnChooseDocx: 'Выбрать файл .docx',
      linkDownloadSample: 'Скачать образец .docx',
      formatExampleHead: 'Формат вопросов в Word',
      pasteTextToggle: 'Или вставить текст вопросов напрямую',
      labelPasteText: 'Текст с вопросами и вариантами',
      btnParseText: 'Распознать текст',
      labelQuizTitle: 'Название викторины (обязательно)',
      labelQuizDesc: 'Описание (необязательно)',
      labelDefaultDuration: 'Секунд на вопрос',
      helpDefaultDuration: 'От 5 до 300 с',
      labelSearchQuestions: 'Поиск по вопросам',
      btnAddQuestion: 'Добавить вопрос',
      btnPrevPage: 'Назад',
      btnNextPage: 'Вперед',
      setupTitle: 'Настройка игры',
      labelQuestionDuration: 'Длительность каждого вопроса (в секундах)',
      unitSeconds: 'секунд на ответ',
      legendQuestionSubset: 'Выбор вопросов из банка',
      subsetRandom: 'Случайная выборка вопросов:',
      subsetRange: 'Диапазон номеров:',
      subsetTo: 'по',
      legendGameOptions: 'Параметры показа',
      optShuffleAnswers: 'Перемешивать порядок вариантов ответа в каждом вопросе',
      optShuffleQuestions: 'Перемешивать порядок самих вопросов',
      optAutoNext: 'Автоматически переходить дальше через 3 секунды после показа правильного ответа',
      btnBack: 'Назад',
      btnStartNow: 'Начать викторину',
      hudQuestion: 'Вопрос',
      hudScore: 'Очки',
      hudStreak: 'Серия',
      hudTimeLeft: 'Осталось сек',
      hudPlayers: 'Участники',
      btnFinishQuiz: 'Завершить',
      btnNextQuestion: 'Следующий вопрос',
      btnShowResults: 'Показать итоги',
      resultsTitle: 'Итоги викторины',
      btnToLibrary: 'В библиотеку',
      btnPlayAgain: 'Сыграть заново',
      btnRetryWrong: 'Пройти ошибки',
      statScore: 'Набрано очков',
      statCorrect: 'Правильных ответов',
      statAccuracy: 'Точность',
      statMistakes: 'Допущено ошибок',
      wrongAnswersHeading: 'Разбор неверных ответов',
      allAnswersHeading: 'Разбор всех вопросов',
      filterWrongOnly: 'Неверные ответы',
      filterAllQuestions: 'Все вопросы',
      perfectTitle: 'Ни одной ошибки',
      perfectBody: 'Вы ответили правильно на все вопросы этой сессии. Переключите вкладку выше, если хотите просмотреть полный список ответов.',
      btnExitRoom: 'Выйти',
      lobbyPinCaption: 'Код подключения (Game PIN)',
      lobbyLinkCaption: 'Ссылка для входа из интернета',
      btnCopyLink: 'Скопировать ссылку',
      btnCopied: 'Ссылка скопирована',
      btnHostStart: 'Начать игру для всех',
      lobbyRosterHead: 'Подключившиеся игроки',
      lobbyWaitingNote: 'Ожидаем участников. Как только все зайдут по PIN или ссылке, ведущий запустит первый вопрос.',
      btnRevealNow: 'Показать ответ сейчас',
      standingsHead: 'Таблица лидеров',
      finalLeaderboardHead: 'Итоговый рейтинг участников',
      colPlayer: 'Участник',
      colCorrect: 'Верно',
      colPoints: 'Очки',
      liveFinishedTitle: 'Финальный результат комнаты',
      liveRoomAriaTitle: 'Живая комната викторины',
      liveErrorHead: 'Не удалось подключиться к комнате',
      draftClearedMsg: 'Черновик очищен.',
      footerMeta: 'Импорт вопросов Word (.docx), настраиваемый таймер и разбор ошибок.',
      // Dynamic strings
      playSolo: 'Играть соло',
      hostLive: 'Живая игра (PIN)',
      editQuiz: 'Изменить',
      exportDocx: 'Word .docx',
      deleteQuiz: 'Удалить',
      questionsCount: (n) => `${n} вопр.`,
      defaultSecShort: (s) => `${s} с на вопрос`,
      allQuestionsLabel: (n) => `Все вопросы подряд (${n})`,
      setupSoloBtn: 'Запустить одиночную игру',
      setupLiveBtn: 'Открыть комнату с PIN',
      bankQuestionNum: (n) => `Вопрос №${n}`,
      verdictCorrect: (pts) => `Верно (+${pts} очков)`,
      verdictWrong: 'Неверный ответ',
      verdictTimeout: 'Время истекло',
      correctAnswerIs: (txt) => `Правильный ответ: ${txt}`,
      stampCorrect: '✓ Правильный ответ',
      stampYourPick: 'Ваш выбор',
      stampLocked: 'Ответ принят',
      yourAnswerLabel: 'Ваш ответ',
      correctAnswerLabel: 'Правильный ответ',
      noAnswerTimeout: 'Ответ не дан (время вышло)',
      badgeMistake: 'Ошибка',
      badgeRight: 'Верно',
      resultsSubtitle: (title, right, total) => `${title}: правильных ответов ${right} из ${total}.`,
      retryWrongBtnCount: (n) => `Пройти ошибки (${n})`,
      pinInvalid: 'Введите ровно 6 цифр кода игры.',
      nickInvalid: 'Укажите имя длиной от 1 до 28 символов.',
      titleInvalid: 'Введите название викторины перед сохранением.',
      importBusy: 'Чтение документа Word…',
      importSuccess: (n, name) => `Импортировано вопросов: ${n} (${name}). Проверьте и нажмите «Сохранить викторину».`,
      quizSaved: 'Викторина сохранена.',
      quizDeleted: (title) => `Викторина «${title}» удалена.`,
      editorCount: (n) => `Вопросы (${n})`,
      qCardTitle: (n) => `Вопрос #${n}`,
      qTextLabel: 'Текст вопроса',
      qCustomSecLabel: 'Свой таймер (с, необяз.)',
      addOption: 'Добавить вариант',
      removeQuestion: 'Удалить вопрос',
      markCorrectTitle: 'Отметить как правильный ответ',
      lobbyStatusWord: 'Лобби',
      answeredCounter: (a, b) => `Ответили: ${a} из ${b}`,
      waitingReveal: 'Ответ записан. Ожидаем окончания таймера…',
      hostReviewAccuracy: (r, w) => `Верно ответили: ${r}, ошиблись: ${w}`,
      noPlayersYet: 'Пока никто не подключился. Отправьте участникам ссылку или 6 цифр PIN.'
    },
    en: {
      skipToContent: 'Skip to content',
      navQuizzes: 'Quizzes',
      navJoin: 'Join by PIN',
      navCreate: 'Create quiz',
      hubTitle: 'Quiz library',
      hubLead: 'Import questions from a Word document, set per-question timers, and run solo study sessions or live PIN multiplayer games.',
      btnCreateOrImport: 'Create or import Word',
      quickJoinHead: 'Live game by PIN',
      quickJoinSub: 'Enter the 6-digit code from the host screen and your nickname.',
      labelPin: 'Game PIN',
      labelNickname: 'Nickname',
      btnJoinGame: 'Join room',
      emptyQuizzesHead: 'No quizzes in the library yet',
      emptyQuizzesBody: 'Upload a Word (.docx) file with ✓ marking the right option or build a quiz from scratch.',
      btnUploadFirstDocx: 'Upload Word file',
      errorQuizzesHead: 'Could not load quizzes',
      btnRetry: 'Retry loading',
      btnUndo: 'Undo',
      joinScreenTitle: 'Join a live room',
      joinScreenLead: 'Connect from your phone or laptop to a live hosted quiz.',
      btnEnterLobby: 'Enter lobby',
      creatorTitle: 'Quiz studio',
      creatorLead: 'Import questions from a Word (.docx) file using ✓ on the correct option, or edit questions below.',
      btnResetDraft: 'Clear draft',
      btnSaveQuiz: 'Save quiz',
      importWordHead: 'Import from Word (.docx)',
      importWordHint: 'Supports numbered questions where the correct option starts with ✓, ✔, or +.',
      btnChooseDocx: 'Choose .docx file',
      linkDownloadSample: 'Download sample .docx',
      formatExampleHead: 'Word file format',
      pasteTextToggle: 'Or paste formatted question text directly',
      labelPasteText: 'Questions and options text',
      btnParseText: 'Parse text',
      labelQuizTitle: 'Quiz title (required)',
      labelQuizDesc: 'Description (optional)',
      labelDefaultDuration: 'Seconds per question',
      helpDefaultDuration: '5 to 300 sec',
      labelSearchQuestions: 'Filter questions',
      btnAddQuestion: 'Add question',
      btnPrevPage: 'Previous',
      btnNextPage: 'Next',
      setupTitle: 'Game settings',
      labelQuestionDuration: 'Duration of each question (in seconds)',
      unitSeconds: 'seconds per question',
      legendQuestionSubset: 'Questions to include',
      subsetRandom: 'Random sample of questions:',
      subsetRange: 'Question number range:',
      subsetTo: 'to',
      legendGameOptions: 'Display options',
      optShuffleAnswers: 'Shuffle answer choices on every question',
      optShuffleQuestions: 'Shuffle question order',
      optAutoNext: 'Auto-advance 3 seconds after displaying the correct answer',
      btnBack: 'Back',
      btnStartNow: 'Start quiz',
      hudQuestion: 'Question',
      hudScore: 'Score',
      hudStreak: 'Streak',
      hudTimeLeft: 'Sec left',
      hudPlayers: 'Players',
      btnFinishQuiz: 'Finish',
      btnNextQuestion: 'Next question',
      btnShowResults: 'View results',
      resultsTitle: 'Quiz results',
      btnToLibrary: 'Back to library',
      btnPlayAgain: 'Play again',
      btnRetryWrong: 'Retry wrong answers',
      statScore: 'Total points',
      statCorrect: 'Correct answers',
      statAccuracy: 'Accuracy',
      statMistakes: 'Wrong answers',
      wrongAnswersHeading: 'Wrong answered questions',
      allAnswersHeading: 'All questions review',
      filterWrongOnly: 'Wrong answers',
      filterAllQuestions: 'All questions',
      perfectTitle: 'Zero wrong answers',
      perfectBody: 'You answered every question in this session correctly. Switch the tab above to inspect all questions.',
      btnExitRoom: 'Leave',
      lobbyPinCaption: 'Room Game PIN',
      lobbyLinkCaption: 'Internet join link',
      btnCopyLink: 'Copy join link',
      btnCopied: 'Link copied',
      btnHostStart: 'Start game for everyone',
      lobbyRosterHead: 'Connected players',
      lobbyWaitingNote: 'Waiting for players to join via PIN or link before starting Question 1.',
      btnRevealNow: 'Show answer now',
      standingsHead: 'Leaderboard',
      finalLeaderboardHead: 'Final standings',
      colPlayer: 'Player',
      colCorrect: 'Correct',
      colPoints: 'Score',
      liveFinishedTitle: 'Final room results',
      liveRoomAriaTitle: 'Live quiz room',
      liveErrorHead: 'Could not connect to room',
      draftClearedMsg: 'Draft cleared.',
      footerMeta: 'Word (.docx) question import, configurable timer, and wrong-answer review.',
      playSolo: 'Play solo',
      hostLive: 'Host live (PIN)',
      editQuiz: 'Edit',
      exportDocx: 'Word .docx',
      deleteQuiz: 'Delete',
      questionsCount: (n) => `${n} Qs`,
      defaultSecShort: (s) => `${s}s per Q`,
      allQuestionsLabel: (n) => `All questions in order (${n})`,
      setupSoloBtn: 'Start solo quiz',
      setupLiveBtn: 'Create live PIN room',
      bankQuestionNum: (n) => `Question #${n}`,
      verdictCorrect: (pts) => `Correct (+${pts} pts)`,
      verdictWrong: 'Incorrect answer',
      verdictTimeout: 'Time expired',
      correctAnswerIs: (txt) => `Correct answer: ${txt}`,
      stampCorrect: '✓ Correct answer',
      stampYourPick: 'Your pick',
      stampLocked: 'Locked in',
      yourAnswerLabel: 'Your answer',
      correctAnswerLabel: 'Correct answer',
      noAnswerTimeout: 'No answer (time expired)',
      badgeMistake: 'Wrong',
      badgeRight: 'Correct',
      resultsSubtitle: (title, right, total) => `${title}: ${right} of ${total} answered correctly.`,
      retryWrongBtnCount: (n) => `Retry mistakes (${n})`,
      pinInvalid: 'Enter a valid 6-digit Game PIN.',
      nickInvalid: 'Enter a nickname between 1 and 28 characters.',
      titleInvalid: 'Enter a quiz title before saving.',
      importBusy: 'Reading Word document…',
      importSuccess: (n, name) => `Imported ${n} questions from ${name}. Review and click Save quiz.`,
      quizSaved: 'Quiz saved.',
      quizDeleted: (title) => `Deleted "${title}".`,
      editorCount: (n) => `Questions (${n})`,
      qCardTitle: (n) => `Question #${n}`,
      qTextLabel: 'Question text',
      qCustomSecLabel: 'Custom timer (s, opt.)',
      addOption: 'Add option',
      removeQuestion: 'Remove question',
      markCorrectTitle: 'Mark as correct answer',
      lobbyStatusWord: 'Lobby',
      answeredCounter: (a, b) => `Answered: ${a} of ${b}`,
      waitingReveal: 'Answer locked. Waiting for reveal…',
      hostReviewAccuracy: (r, w) => `Correct: ${r}, Missed: ${w}`,
      noPlayersYet: 'No players have joined yet. Share the link or 6-digit PIN.'
    }
  };

  // Geometric SVG badges for answer tiles (0..5) — accessible & zero emoji
  const SHAPE_SVGS = [
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12,3 22,20 2,20"/></svg>',
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12,2 22,12 12,22 2,12"/></svg>',
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="9"/></svg>',
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="4" y="4" width="16" height="16"/></svg>',
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/></svg>',
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12,2 21,7 21,17 12,22 3,17 3,7"/></svg>'
  ];

  // -------------------------------------------------------------------------
  // State
  // -------------------------------------------------------------------------
  const state = {
    lang: localStorage.getItem('quizwerk_lang') === 'en' ? 'en' : 'ru',
    view: 'quizzes',
    publicBaseUrl: window.location.origin,
    quizzes: [],
    deletedBackup: null,
    clearedDraftBackup: null,
    undoTimer: null,

    // Creator state
    draft: {
      id: null,
      title: '',
      description: '',
      defaultDuration: 20,
      questions: []
    },
    editorPage: 1,
    editorPageSize: 20,
    editorFilter: '',

    // Session configurator target
    setupTarget: {
      quiz: null,
      mode: 'solo' // 'solo' | 'live'
    },

    // Solo active game state
    solo: {
      quizTitle: '',
      sourceQuiz: null,
      lastConfig: null,
      deck: [],
      index: 0,
      score: 0,
      streak: 0,
      phase: 'idle', // 'question' | 'reveal' | 'done'
      startedAt: 0,
      endsAt: 0,
      rafId: null,
      autoNextTimer: null,
      autoNext: false,
      history: [],
      reviewFilter: 'wrong'
    },

    // Live multiplayer state
    live: {
      pin: '',
      token: '',
      role: 'spectator',
      eventSource: null,
      room: null,
      rafId: null
    }
  };

  const t = (key, ...args) => {
    const dict = I18N[state.lang] || I18N.ru;
    const val = dict[key] !== undefined ? dict[key] : I18N.ru[key];
    return typeof val === 'function' ? val(...args) : val || key;
  };

  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // -------------------------------------------------------------------------
  // Navigation & URL Sync
  // -------------------------------------------------------------------------
  const SCREENS = ['quizzes', 'join', 'create', 'setup', 'solo', 'results', 'live'];

  function showView(name, pushUrl = true) {
    state.view = name;
    for (const s of SCREENS) {
      const el = $(`view-${s}`);
      if (el) el.hidden = s !== name;
    }
    document.querySelectorAll('.topnav__link').forEach((btn) => {
      btn.classList.toggle('is-current', btn.dataset.nav === name);
    });
    if (pushUrl) {
      const url = new URL(window.location.href);
      if (name === 'quizzes') {
        url.searchParams.delete('view');
        url.searchParams.delete('room');
      } else if (name === 'live' && state.live.pin) {
        url.searchParams.set('room', state.live.pin);
        url.searchParams.delete('view');
      } else if (['join', 'create'].includes(name)) {
        url.searchParams.set('view', name);
      }
      window.history.replaceState({}, '', url);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function applyLanguage() {
    document.documentElement.lang = state.lang;
    const radio = $(`lang-${state.lang}`);
    if (radio) radio.checked = true;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const translated = t(key);
      if (typeof translated === 'string') {
        el.textContent = translated;
      }
    });

    renderQuizList();
    if (state.view === 'create') renderEditorQuestions();
    if (state.view === 'results') renderSoloResults();
    if (state.view === 'live' && state.live.room) renderLiveRoom(state.live.room);
  }

  // -------------------------------------------------------------------------
  // Quiz Library Loading & Rendering (4 states: loading, empty, error, full)
  // -------------------------------------------------------------------------
  async function loadServerInfo() {
    try {
      const res = await fetch('/api/info');
      if (res.ok) {
        const info = await res.json();
        if (info.publicUrl) state.publicBaseUrl = info.publicUrl.replace(/\/$/, '');
      }
    } catch (_) {
      // Keep window.location.origin fallback
    }
  }

  async function fetchQuizzes() {
    const loadingEl = $('quizzes-loading');
    const emptyEl = $('quizzes-empty');
    const errorEl = $('quizzes-error');
    const listEl = $('quizzes-list');

    loadingEl.hidden = false;
    emptyEl.hidden = true;
    errorEl.hidden = true;
    listEl.hidden = true;

    try {
      const res = await fetch('/api/quizzes');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      state.quizzes = Array.isArray(data.quizzes) ? data.quizzes : [];
      loadingEl.hidden = true;
      renderQuizList();
    } catch (err) {
      loadingEl.hidden = true;
      errorEl.hidden = false;
      $('quizzes-error-msg').textContent = err.message;
    }
  }

  function renderQuizList() {
    const emptyEl = $('quizzes-empty');
    const listEl = $('quizzes-list');
    if (!$('quizzes-loading').hidden || !$('quizzes-error').hidden) return;

    if (state.quizzes.length === 0) {
      emptyEl.hidden = false;
      listEl.hidden = true;
      listEl.innerHTML = '';
      return;
    }

    emptyEl.hidden = true;
    listEl.hidden = false;
    listEl.innerHTML = state.quizzes
      .map(
        (q) => `
      <article class="quiz-row" role="listitem">
        <div class="quiz-row__main">
          <h3>${escapeHtml(q.title)}</h3>
          ${q.description ? `<p>${escapeHtml(q.description)}</p>` : ''}
          <div class="quiz-row__facts num">
            <span>${escapeHtml(t('questionsCount', q.questionCount))}</span>
            <span>${escapeHtml(t('defaultSecShort', q.defaultDuration || 20))}</span>
          </div>
        </div>
        <div class="quiz-row__actions">
          <button class="btn btn--primary" type="button" data-quiz-action="solo" data-id="${escapeHtml(q.id)}">${escapeHtml(t('playSolo'))}</button>
          <button class="btn" type="button" data-quiz-action="live" data-id="${escapeHtml(q.id)}">${escapeHtml(t('hostLive'))}</button>
          <button class="btn btn--sm" type="button" data-quiz-action="edit" data-id="${escapeHtml(q.id)}">${escapeHtml(t('editQuiz'))}</button>
          <a class="btn btn--sm" href="/api/quizzes/${encodeURIComponent(q.id)}/docx" download>${escapeHtml(t('exportDocx'))}</a>
          <button class="btn btn--sm btn--danger" type="button" data-quiz-action="delete" data-id="${escapeHtml(q.id)}">${escapeHtml(t('deleteQuiz'))}</button>
        </div>
      </article>`
      )
      .join('');
  }

  async function loadFullQuiz(id) {
    const res = await fetch(`/api/quizzes/${encodeURIComponent(id)}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to load quiz.');
    return data.quiz;
  }

  async function handleDeleteQuiz(id) {
    try {
      const fullQuiz = await loadFullQuiz(id);
      const res = await fetch(`/api/quizzes/${encodeURIComponent(id)}`, { method: 'DELETE' });
      if (!res.ok) return;

      state.deletedBackup = fullQuiz;
      state.clearedDraftBackup = null;
      if (state.undoTimer) clearTimeout(state.undoTimer);
      $('undo-msg').textContent = t('quizDeleted', fullQuiz.title);
      $('undo-bar').hidden = false;
      state.undoTimer = setTimeout(() => {
        $('undo-bar').hidden = true;
        state.deletedBackup = null;
      }, 8000);

      await fetchQuizzes();
    } catch (_) {
      // Ignore
    }
  }

  async function undoDeleteQuiz() {
    if (state.clearedDraftBackup) {
      const prevDraft = state.clearedDraftBackup;
      state.clearedDraftBackup = null;
      $('undo-bar').hidden = true;
      resetCreatorDraft(prevDraft);
      return;
    }
    if (!state.deletedBackup) return;
    const restore = state.deletedBackup;
    state.deletedBackup = null;
    $('undo-bar').hidden = true;
    await fetch('/api/quizzes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(restore)
    });
    await fetchQuizzes();
  }

  // -------------------------------------------------------------------------
  // Quiz Creator & Word (.docx) Importer
  // -------------------------------------------------------------------------
  function makeBlankQuestion(num) {
    return {
      id: `q-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
      number: num,
      question: '',
      durationSec: null,
      options: [
        { text: '', isCorrect: true },
        { text: '', isCorrect: false },
        { text: '', isCorrect: false },
        { text: '', isCorrect: false }
      ]
    };
  }

  function resetCreatorDraft(quiz = null) {
    if (quiz) {
      state.draft = {
        id: quiz.id,
        title: quiz.title || '',
        description: quiz.description || '',
        defaultDuration: quiz.defaultDuration || 20,
        questions: quiz.questions.map((q, idx) => ({
          id: q.id || `q-${idx + 1}`,
          number: q.number || idx + 1,
          question: q.question,
          durationSec: q.durationSec || null,
          options: q.options.map((o) => ({ text: o.text, isCorrect: Boolean(o.isCorrect) }))
        }))
      };
    } else {
      state.draft = {
        id: null,
        title: '',
        description: '',
        defaultDuration: 20,
        questions: [makeBlankQuestion(1)]
      };
    }
    state.editorPage = 1;
    state.editorFilter = '';
    $('editor-search').value = '';
    $('quiz-title-input').value = state.draft.title;
    $('quiz-desc-input').value = state.draft.description;
    $('quiz-duration-input').value = state.draft.defaultDuration;
    $('quiz-title-input').removeAttribute('aria-invalid');
    $('quiz-title-help').textContent = '';
    $('import-status').textContent = '';
    $('import-status').className = 'field-help';
    renderEditorQuestions();
  }

  function getFilteredDraftQuestions() {
    const q = state.editorFilter.trim().toLowerCase();
    if (!q) return state.draft.questions.map((item, idx) => ({ item, idx }));
    return state.draft.questions
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => item.question.toLowerCase().includes(q) || String(item.number).includes(q));
  }

  function renderEditorQuestions() {
    $('editor-count-heading').textContent = t('editorCount', state.draft.questions.length);
    const filtered = getFilteredDraftQuestions();
    const totalPages = Math.max(1, Math.ceil(filtered.length / state.editorPageSize));
    if (state.editorPage > totalPages) state.editorPage = totalPages;

    const start = (state.editorPage - 1) * state.editorPageSize;
    const slice = filtered.slice(start, start + state.editorPageSize);

    const container = $('editor-questions-list');
    container.innerHTML = slice
      .map(({ item, idx }) => {
        const optsHtml = item.options
          .map(
            (opt, oIdx) => `
          <div class="opt-editor-row">
            <button
              class="correct-toggle ${opt.isCorrect ? 'is-correct' : ''}"
              type="button"
              data-ed-action="mark-correct"
              data-qidx="${idx}"
              data-oidx="${oIdx}"
              title="${escapeHtml(t('markCorrectTitle'))}"
              aria-label="${escapeHtml(t('markCorrectTitle'))} ${oIdx + 1}"
            >${opt.isCorrect ? '✓' : oIdx + 1}</button>
            <input
              class="input"
              type="text"
              data-ed-input="opt-text"
              data-qidx="${idx}"
              data-oidx="${oIdx}"
              value="${escapeHtml(opt.text)}"
              aria-label="Option ${oIdx + 1}"
              placeholder="${oIdx === 0 ? 'в палеолите' : `Вариант ${oIdx + 1}`}"
            >
            <button
              class="btn btn--danger"
              type="button"
              data-ed-action="del-opt"
              data-qidx="${idx}"
              data-oidx="${oIdx}"
              ${item.options.length <= 2 ? 'disabled' : ''}
              aria-label="Remove option ${oIdx + 1}"
            >×</button>
          </div>`
          )
          .join('');

        return `
        <article class="q-editor-item">
          <div class="q-editor-item__head">
            <span class="q-editor-item__title num">${escapeHtml(t('qCardTitle', item.number || idx + 1))}</span>
            <div class="q-editor-item__tools">
              <label class="unit-note" for="q-dur-${idx}">${escapeHtml(t('qCustomSecLabel'))}</label>
              <input
                class="input input--compact num"
                id="q-dur-${idx}"
                type="number"
                min="5"
                max="300"
                placeholder="${state.draft.defaultDuration}"
                value="${item.durationSec || ''}"
                data-ed-input="q-dur"
                data-qidx="${idx}"
              >
              <button
                class="btn btn--danger"
                type="button"
                data-ed-action="del-q"
                data-qidx="${idx}"
                ${state.draft.questions.length <= 1 ? 'disabled' : ''}
              >${escapeHtml(t('removeQuestion'))}</button>
            </div>
          </div>
          <div class="q-editor-item__body">
            <div>
              <label class="field-label" for="q-stem-${idx}">${escapeHtml(t('qTextLabel'))}</label>
              <input
                class="input"
                id="q-stem-${idx}"
                type="text"
                data-ed-input="q-stem"
                data-qidx="${idx}"
                value="${escapeHtml(item.question)}"
                placeholder="В какой период истории человечества огонь добывали путем трения?"
              >
            </div>
            <div class="opt-editor-rows">${optsHtml}</div>
            <div>
              <button
                class="btn btn--sm"
                type="button"
                data-ed-action="add-opt"
                data-qidx="${idx}"
                ${item.options.length >= 6 ? 'disabled' : ''}
              >${escapeHtml(t('addOption'))}</button>
            </div>
          </div>
        </article>`;
      })
      .join('');

    const pager = $('editor-pager');
    pager.hidden = totalPages <= 1;
    $('editor-page-label').textContent = `${state.editorPage} / ${totalPages}`;
    $('btn-page-prev').disabled = state.editorPage <= 1;
    $('btn-page-next').disabled = state.editorPage >= totalPages;
  }

  async function handleDocxUpload(file) {
    if (!file) return;
    const statusEl = $('import-status');
    statusEl.className = 'field-help';
    statusEl.textContent = t('importBusy');

    try {
      const arrayBuf = await file.arrayBuffer();
      const bytes = new Uint8Array(arrayBuf);
      let binary = '';
      const chunkSize = 0x8000;
      for (let i = 0; i < bytes.length; i += chunkSize) {
        binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
      }
      const base64 = btoa(binary);

      const res = await fetch('/api/import-docx', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filename: file.name, base64 })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Import failed.');

      applyImportedQuestions(data.title, data.questions, file.name);
    } catch (err) {
      statusEl.className = 'field-help is-error';
      statusEl.textContent = err.message;
    }
  }

  async function handlePasteTextImport() {
    const raw = $('paste-raw-text').value.trim();
    const statusEl = $('import-status');
    if (!raw) return;

    try {
      const res = await fetch('/api/import-text', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: raw, title: $('quiz-title-input').value.trim() })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to parse text.');
      applyImportedQuestions(data.title, data.questions, 'text');
      $('paste-raw-text').value = '';
    } catch (err) {
      statusEl.className = 'field-help is-error';
      statusEl.textContent = err.message;
    }
  }

  function applyImportedQuestions(title, questions, sourceLabel) {
    // Replace blank initial placeholder, or replace draft with imported questions
    const hasMeaningfulExisting =
      state.draft.questions.length > 1 ||
      (state.draft.questions[0] && state.draft.questions[0].question.trim().length > 0);

    if (!hasMeaningfulExisting) {
      state.draft.questions = questions.map((q, idx) => ({
        id: q.id || `q-${idx + 1}`,
        number: q.number || idx + 1,
        question: q.question,
        durationSec: null,
        options: q.options
      }));
    } else {
      const offset = state.draft.questions.length;
      const appended = questions.map((q, idx) => ({
        id: `q-${offset + idx + 1}`,
        number: offset + idx + 1,
        question: q.question,
        durationSec: null,
        options: q.options
      }));
      state.draft.questions = [...state.draft.questions, ...appended];
    }

    if (!$('quiz-title-input').value.trim() && title) {
      $('quiz-title-input').value = title;
      state.draft.title = title;
    }

    state.editorPage = 1;
    renderEditorQuestions();

    const statusEl = $('import-status');
    statusEl.className = 'field-help is-ok';
    statusEl.textContent = t('importSuccess', questions.length, sourceLabel);
  }

  async function saveQuizFromCreator() {
    const titleInput = $('quiz-title-input');
    const titleHelp = $('quiz-title-help');
    const title = titleInput.value.trim();

    if (!title) {
      titleInput.setAttribute('aria-invalid', 'true');
      titleHelp.className = 'field-help is-error';
      titleHelp.textContent = t('titleInvalid');
      titleInput.focus();
      return;
    }
    titleInput.removeAttribute('aria-invalid');
    titleHelp.textContent = '';

    const saveBtn = $('btn-save-quiz');
    saveBtn.disabled = true;
    saveBtn.setAttribute('aria-busy', 'true');

    const payload = {
      title,
      description: $('quiz-desc-input').value.trim(),
      defaultDuration: Number($('quiz-duration-input').value) || 20,
      questions: state.draft.questions
    };

    try {
      const url = state.draft.id ? `/api/quizzes/${encodeURIComponent(state.draft.id)}` : '/api/quizzes';
      const method = state.draft.id ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not save quiz.');

      await fetchQuizzes();
      showView('quizzes');
    } catch (err) {
      titleHelp.className = 'field-help is-error';
      titleHelp.textContent = err.message;
    } finally {
      saveBtn.disabled = false;
      saveBtn.removeAttribute('aria-busy');
    }
  }

  // -------------------------------------------------------------------------
  // Session Setup Configurator (Duration, Subset, Shuffling)
  // -------------------------------------------------------------------------
  async function openSetupForQuiz(quizId, mode) {
    const quiz = await loadFullQuiz(quizId);
    state.setupTarget = { quiz, mode };

    $('setup-quiz-name').textContent = `${quiz.title} (${t('questionsCount', quiz.questions.length)})`;
    const defDur = quiz.defaultDuration || 20;
    $('setup-duration-custom').value = defDur;
    syncDurationPresetButtons(defDur);

    const total = quiz.questions.length;
    $('setup-random-count').max = total;
    $('setup-random-count').value = Math.min(20, total);
    $('setup-range-from').max = total;
    $('setup-range-from').value = 1;
    $('setup-range-to').max = total;
    $('setup-range-to').value = Math.min(30, total);
    $('setup-all-label').textContent = t('allQuestionsLabel', total);

    const defaultSubset = total > 35 ? 'random' : 'all';
    document.querySelectorAll('input[name="subset-mode"]').forEach((r) => {
      r.checked = r.value === defaultSubset;
    });

    $('setup-autonext-row').hidden = mode === 'live';
    $('btn-launch-session').textContent = mode === 'live' ? t('setupLiveBtn') : t('setupSoloBtn');
    showView('setup');
  }

  function syncDurationPresetButtons(sec) {
    document.querySelectorAll('.preset-btn').forEach((b) => {
      b.classList.toggle('is-picked', Number(b.dataset.sec) === Number(sec));
    });
  }

  function collectSetupConfig() {
    const durationSec = Math.min(300, Math.max(5, Math.round(Number($('setup-duration-custom').value) || 20)));
    const subsetRadio = document.querySelector('input[name="subset-mode"]:checked');
    const subsetMode = subsetRadio ? subsetRadio.value : 'all';
    return {
      durationSec,
      subsetMode,
      randomCount: Number($('setup-random-count').value) || 20,
      rangeFrom: Number($('setup-range-from').value) || 1,
      rangeTo: Number($('setup-range-to').value) || 30,
      shuffleOptions: $('setup-shuffle-options').checked,
      shuffleQuestions: $('setup-shuffle-questions').checked,
      autoNext: $('setup-auto-next').checked
    };
  }

  // -------------------------------------------------------------------------
  // Solo Kahoot-Style Gameplay & Immediate Correct Answer Reveal
  // -------------------------------------------------------------------------
  function buildClientDeck(quiz, config) {
    let pool = quiz.questions.map((q, idx) => ({
      ...q,
      number: q.number || idx + 1
    }));

    if (config.subsetMode === 'range') {
      const from = Math.max(1, config.rangeFrom);
      const to = Math.max(from, config.rangeTo);
      const sliced = pool.filter((_, idx) => idx + 1 >= from && idx + 1 <= to);
      if (sliced.length > 0) pool = sliced;
    }

    if (config.shuffleQuestions) {
      pool = shuffleArray(pool);
    }

    if (config.subsetMode === 'random') {
      const count = Math.max(1, Math.min(pool.length, config.randomCount));
      pool = shuffleArray(pool).slice(0, count);
    }

    return pool.map((q) => {
      const opts = config.shuffleOptions ? shuffleArray(q.options) : q.options.map((o) => ({ ...o }));
      const correctIndex = Math.max(0, opts.findIndex((o) => o.isCorrect));
      return {
        number: q.number,
        question: q.question,
        durationSec: config.durationSec || q.durationSec || quiz.defaultDuration || 20,
        options: opts.map((o) => o.text),
        correctIndex,
        rawQuestion: q
      };
    });
  }

  function startSoloWithDeck(title, deck, sourceQuiz, config) {
    stopSoloTimers();
    state.solo = {
      quizTitle: title,
      sourceQuiz,
      lastConfig: config,
      deck,
      index: 0,
      score: 0,
      streak: 0,
      phase: 'question',
      startedAt: 0,
      endsAt: 0,
      rafId: null,
      autoNextTimer: null,
      autoNext: Boolean(config && config.autoNext),
      history: [],
      reviewFilter: 'wrong'
    };
    showView('solo');
    presentSoloQuestion(0);
  }

  function stopSoloTimers() {
    if (state.solo.rafId) {
      cancelAnimationFrame(state.solo.rafId);
      state.solo.rafId = null;
    }
    if (state.solo.autoNextTimer) {
      clearTimeout(state.solo.autoNextTimer);
      state.solo.autoNextTimer = null;
    }
  }

  function presentSoloQuestion(idx) {
    stopSoloTimers();
    if (idx >= state.solo.deck.length) {
      finishSoloQuiz();
      return;
    }

    state.solo.index = idx;
    state.solo.phase = 'question';
    const q = state.solo.deck[idx];
    const durMs = q.durationSec * 1000;
    state.solo.startedAt = performance.now();
    state.solo.endsAt = state.solo.startedAt + durMs;

    $('solo-progress').textContent = `${idx + 1} / ${state.solo.deck.length}`;
    $('solo-score').textContent = String(state.solo.score);
    $('solo-streak').textContent = String(state.solo.streak);
    $('solo-bank-num').textContent = t('bankQuestionNum', q.number);
    $('solo-question-text').textContent = q.question;
    $('solo-reveal-banner').hidden = true;

    const grid = $('solo-options-grid');
    grid.classList.remove('is-revealed');
    grid.innerHTML = q.options
      .map(
        (optText, oIdx) => `
      <button class="answer-tile answer-tile--${oIdx % 6}" type="button" data-solo-opt="${oIdx}">
        <span class="answer-tile__mark">${SHAPE_SVGS[oIdx % 6]}</span>
        <span class="answer-tile__text">${escapeHtml(optText)}</span>
        <span class="answer-tile__meta">
          <span class="answer-tile__key num">${oIdx + 1}</span>
        </span>
      </button>`
      )
      .join('');

    const timerBar = $('solo-timer-bar');
    const timerNum = $('solo-timer-num');
    const timerCell = timerNum.parentElement;

    const tick = (now) => {
      if (state.solo.phase !== 'question') return;
      const remainingMs = Math.max(0, state.solo.endsAt - now);
      const ratio = remainingMs / durMs;
      const secs = Math.ceil(remainingMs / 1000);
      timerNum.textContent = String(secs);
      timerBar.style.setProperty('--timer-progress', ratio.toFixed(4));
      const urgent = remainingMs <= 5000;
      timerBar.classList.toggle('is-urgent', urgent);
      timerCell.classList.toggle('is-urgent', urgent);

      if (remainingMs <= 0) {
        submitSoloAnswer(null);
        return;
      }
      state.solo.rafId = requestAnimationFrame(tick);
    };
    state.solo.rafId = requestAnimationFrame(tick);
  }

  function submitSoloAnswer(pickedIndex) {
    if (state.solo.phase !== 'question') return;
    stopSoloTimers();
    state.solo.phase = 'reveal';

    const q = state.solo.deck[state.solo.index];
    const elapsedMs = Math.max(0, Math.min(q.durationSec * 1000, performance.now() - state.solo.startedAt));
    const timedOut = pickedIndex === null || pickedIndex === undefined;
    const isCorrect = !timedOut && pickedIndex === q.correctIndex;

    let pointsEarned = 0;
    if (isCorrect) {
      const speedFactor = 1 - elapsedMs / (q.durationSec * 1000 * 2);
      const basePts = Math.round(1000 * Math.max(0.5, Math.min(1, speedFactor)));
      state.solo.streak += 1;
      const bonus = Math.min(300, (state.solo.streak - 1) * 100);
      pointsEarned = basePts + bonus;
      state.solo.score += pointsEarned;
    } else {
      state.solo.streak = 0;
    }

    $('solo-score').textContent = String(state.solo.score);
    $('solo-streak').textContent = String(state.solo.streak);

    state.solo.history.push({
      number: q.number,
      question: q.question,
      yourAnswer: timedOut ? null : q.options[pickedIndex],
      correctAnswer: q.options[q.correctIndex],
      isCorrect,
      pointsEarned,
      rawQuestion: q.rawQuestion
    });

    // Highlight correct answer and user's pick on the Bauhaus board
    const grid = $('solo-options-grid');
    grid.classList.add('is-revealed');
    grid.querySelectorAll('.answer-tile').forEach((tile) => {
      const idx = Number(tile.dataset.soloOpt);
      tile.disabled = true;
      const meta = tile.querySelector('.answer-tile__meta');
      if (idx === q.correctIndex) {
        tile.classList.add('is-correct');
        meta.insertAdjacentHTML('beforeend', `<span class="answer-tile__stamp">${escapeHtml(t('stampCorrect'))}</span>`);
      } else if (!timedOut && idx === pickedIndex) {
        tile.classList.add('is-wrong-pick');
        meta.insertAdjacentHTML('beforeend', `<span class="answer-tile__stamp">${escapeHtml(t('stampYourPick'))}</span>`);
      }
    });

    // Reveal verdict banner
    const banner = $('solo-reveal-banner');
    banner.hidden = false;
    banner.className = `reveal-banner ${isCorrect ? 'is-right' : 'is-wrong'}`;
    $('solo-verdict-title').textContent = isCorrect
      ? t('verdictCorrect', pointsEarned)
      : timedOut
      ? t('verdictTimeout')
      : t('verdictWrong');
    $('solo-verdict-detail').textContent = t('correctAnswerIs', q.options[q.correctIndex]);

    const isLast = state.solo.index + 1 >= state.solo.deck.length;
    const nextBtn = $('btn-solo-next');
    nextBtn.textContent = isLast ? t('btnShowResults') : t('btnNextQuestion');
    nextBtn.focus();

    if (state.solo.autoNext) {
      state.solo.autoNextTimer = setTimeout(() => {
        presentSoloQuestion(state.solo.index + 1);
      }, 3000);
    }
  }

  function finishSoloQuiz() {
    stopSoloTimers();
    state.solo.phase = 'done';
    state.solo.reviewFilter = 'wrong';
    renderSoloResults();
    showView('results');
  }

  function renderSoloResults() {
    const hist = state.solo.history;
    const total = hist.length;
    const right = hist.filter((h) => h.isCorrect).length;
    const wrongItems = hist.filter((h) => !h.isCorrect);
    const pct = total > 0 ? Math.round((right / total) * 100) : 0;

    $('results-subtitle').textContent = t('resultsSubtitle', state.solo.quizTitle, right, total);
    $('res-score').textContent = String(state.solo.score);
    $('res-correct').textContent = `${right} / ${total}`;
    $('res-accuracy').textContent = `${pct}%`;
    $('res-wrong-count').textContent = String(wrongItems.length);

    const retryWrongBtn = $('btn-retry-wrong');
    retryWrongBtn.hidden = wrongItems.length === 0;
    if (wrongItems.length > 0) {
      retryWrongBtn.textContent = t('retryWrongBtnCount', wrongItems.length);
    }

    const showWrongOnly = state.solo.reviewFilter === 'wrong';
    $('tab-filter-wrong').classList.toggle('is-selected', showWrongOnly);
    $('tab-filter-wrong').setAttribute('aria-selected', String(showWrongOnly));
    $('tab-filter-all').classList.toggle('is-selected', !showWrongOnly);
    $('tab-filter-all').setAttribute('aria-selected', String(!showWrongOnly));
    $('review-section-heading').textContent = showWrongOnly ? t('wrongAnswersHeading') : t('allAnswersHeading');

    const itemsToShow = showWrongOnly ? wrongItems : hist;
    const perfectBox = $('results-perfect-box');
    const listEl = $('results-review-list');

    if (showWrongOnly && wrongItems.length === 0) {
      perfectBox.hidden = false;
      listEl.innerHTML = '';
      return;
    }

    perfectBox.hidden = true;
    listEl.innerHTML = itemsToShow
      .map(
        (item) => `
      <article class="review-item">
        <div class="review-item__head">
          <span class="question-num num">${escapeHtml(t('bankQuestionNum', item.number))}</span>
          <span class="review-badge ${item.isCorrect ? 'review-badge--right' : 'review-badge--wrong'}">
            ${escapeHtml(item.isCorrect ? t('badgeRight') : t('badgeMistake'))}
          </span>
        </div>
        <p class="review-item__q">${escapeHtml(item.question)}</p>
        <div class="review-item__grid">
          <div class="review-answer-well">
            <small>${escapeHtml(t('yourAnswerLabel'))}</small>
            <strong>${escapeHtml(item.yourAnswer || t('noAnswerTimeout'))}</strong>
          </div>
          <div class="review-answer-well review-answer-well--correct">
            <small>${escapeHtml(t('correctAnswerLabel'))}</small>
            <strong>✓ ${escapeHtml(item.correctAnswer)}</strong>
          </div>
        </div>
      </article>`
      )
      .join('');
  }

  // -------------------------------------------------------------------------
  // Live Multiplayer (Host + Player PIN Rooms via SSE)
  // -------------------------------------------------------------------------
  function disconnectLiveStream() {
    if (state.live.eventSource) {
      state.live.eventSource.close();
      state.live.eventSource = null;
    }
    if (state.live.rafId) {
      cancelAnimationFrame(state.live.rafId);
      state.live.rafId = null;
    }
  }

  async function hostCreateLiveRoom(quizId, config) {
    const res = await fetch('/api/rooms', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quizId, ...config })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Could not create room.');

    sessionStorage.setItem(`quizwerk_room_${data.pin}`, data.hostToken);
    connectToLiveRoom(data.pin, data.hostToken);
  }

  async function playerJoinLiveRoom(pin, nickname, pinInputEl, helpEl) {
    const cleanPin = String(pin || '').replace(/\D/g, '');
    const cleanNick = String(nickname || '').trim();

    if (cleanPin.length !== 6) {
      pinInputEl.setAttribute('aria-invalid', 'true');
      helpEl.className = 'field-help is-error';
      helpEl.textContent = t('pinInvalid');
      pinInputEl.focus();
      return;
    }
    if (!cleanNick) {
      helpEl.className = 'field-help is-error';
      helpEl.textContent = t('nickInvalid');
      return;
    }
    pinInputEl.removeAttribute('aria-invalid');
    helpEl.textContent = '';

    const savedToken = sessionStorage.getItem(`quizwerk_room_${cleanPin}`) || '';
    try {
      const res = await fetch(`/api/rooms/${cleanPin}/join`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nickname: cleanNick, playerToken: savedToken })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Unable to join room.');

      sessionStorage.setItem(`quizwerk_room_${cleanPin}`, data.playerToken);
      localStorage.setItem('quizwerk_nickname', cleanNick);
      connectToLiveRoom(cleanPin, data.playerToken);
    } catch (err) {
      helpEl.className = 'field-help is-error';
      helpEl.textContent = err.message;
    }
  }

  async function connectToLiveRoom(pin, token) {
    disconnectLiveStream();
    state.live.pin = pin;
    state.live.token = token || sessionStorage.getItem(`quizwerk_room_${pin}`) || '';
    showView('live');

    $('live-loading').hidden = false;
    $('live-error').hidden = true;
    $('live-lobby').hidden = true;
    $('live-play').hidden = true;
    $('live-finished').hidden = true;

    try {
      const snapRes = await fetch(`/api/rooms/${encodeURIComponent(pin)}?token=${encodeURIComponent(state.live.token)}`);
      const snapData = await snapRes.json();
      if (!snapRes.ok) {
        throw new Error(snapData.error || 'Room not found.');
      }
      $('live-loading').hidden = true;
      state.live.room = snapData.room;
      state.live.role = snapData.room.role;
      renderLiveRoom(snapData.room);
    } catch (err) {
      $('live-loading').hidden = true;
      $('live-error').hidden = false;
      $('live-error-msg').textContent = err.message;
      return;
    }

    const es = new EventSource(`/api/rooms/${encodeURIComponent(pin)}/events?token=${encodeURIComponent(state.live.token)}`);
    state.live.eventSource = es;

    es.addEventListener('room', (ev) => {
      try {
        const room = JSON.parse(ev.data);
        $('live-loading').hidden = true;
        $('live-error').hidden = true;
        state.live.room = room;
        state.live.role = room.role;
        renderLiveRoom(room);
      } catch (_) {
        // Ignore malformed frame
      }
    });

    es.onerror = () => {
      if (!state.live.room) {
        $('live-loading').hidden = true;
        $('live-error').hidden = false;
      }
    };
  }

  function renderLiveRoom(room) {
    if (state.live.rafId) {
      cancelAnimationFrame(state.live.rafId);
      state.live.rafId = null;
    }

    $('live-hud-pin').textContent = room.pin;
    $('live-hud-players').textContent = String(room.playerCount);
    $('live-hud-progress').textContent =
      room.status === 'lobby'
        ? t('lobbyStatusWord')
        : `${Math.min(room.currentIndex + 1, room.totalQuestions)} / ${room.totalQuestions}`;

    const lobbyEl = $('live-lobby');
    const playEl = $('live-play');
    const finEl = $('live-finished');
    const timerTrack = $('live-timer-track');

    lobbyEl.hidden = room.status !== 'lobby';
    playEl.hidden = room.status !== 'question' && room.status !== 'reveal';
    finEl.hidden = room.status !== 'finished';
    timerTrack.hidden = room.status !== 'question';

    if (room.status === 'lobby') {
      $('live-hud-timer').textContent = '0';
      $('live-pin-giant').textContent = `${room.pin.slice(0, 3)} ${room.pin.slice(3)}`;
      const joinLink = `${state.publicBaseUrl}/?pin=${room.pin}`;
      $('live-join-url').textContent = joinLink;
      $('btn-host-start').hidden = room.role !== 'host';

      const roster = $('live-player-list');
      if (room.leaderboard.length === 0) {
        roster.innerHTML = `<li class="unit-note">${escapeHtml(t('noPlayersYet'))}</li>`;
      } else {
        roster.innerHTML = room.leaderboard
          .map((p) => `<li class="player-chip">${escapeHtml(p.nickname)}</li>`)
          .join('');
      }
      return;
    }

    if (room.status === 'question' || room.status === 'reveal') {
      const q = room.currentQuestion;
      if (!q) return;

      $('live-bank-num').textContent = t('bankQuestionNum', q.number);
      $('live-question-text').textContent = q.question;

      const isHost = room.role === 'host';
      const isPlayer = room.role === 'player';
      const mySelected = room.me ? room.me.selectedOption : null;

      $('live-host-early-bar').hidden = !(isHost && room.status === 'question');
      $('live-answered-counter').textContent = t('answeredCounter', room.answeredCount, room.playerCount);

      const grid = $('live-options-grid');
      grid.classList.toggle('is-revealed', room.status === 'reveal');
      grid.innerHTML = q.options
        .map((optText, oIdx) => {
          let extraClass = '';
          let stampHtml = '';
          if (room.status === 'reveal') {
            const countBadge = q.optionCounts ? ` (${q.optionCounts[oIdx] || 0})` : '';
            if (oIdx === q.correctIndex) {
              extraClass = 'is-correct';
              stampHtml = `<span class="answer-tile__stamp">${escapeHtml(t('stampCorrect'))}${escapeHtml(countBadge)}</span>`;
            } else if (mySelected === oIdx) {
              extraClass = 'is-wrong-pick';
              stampHtml = `<span class="answer-tile__stamp">${escapeHtml(t('stampYourPick'))}${escapeHtml(countBadge)}</span>`;
            } else if (isHost && q.optionCounts) {
              stampHtml = `<span class="answer-tile__key num">${q.optionCounts[oIdx] || 0}</span>`;
            }
          } else if (mySelected === oIdx) {
            extraClass = 'is-locked-pick';
            stampHtml = `<span class="answer-tile__stamp">${escapeHtml(t('stampLocked'))}</span>`;
          }

          const disabledAttr = !isPlayer || room.status !== 'question' || mySelected !== null ? 'disabled' : '';
          return `
          <button class="answer-tile answer-tile--${oIdx % 6} ${extraClass}" type="button" data-live-opt="${oIdx}" ${disabledAttr}>
            <span class="answer-tile__mark">${SHAPE_SVGS[oIdx % 6]}</span>
            <span class="answer-tile__text">${escapeHtml(optText)}</span>
            <span class="answer-tile__meta">
              <span class="answer-tile__key num">${oIdx + 1}</span>
              ${stampHtml}
            </span>
          </button>`;
        })
        .join('');

      const banner = $('live-reveal-banner');
      const standingsBox = $('live-standings-box');

      if (room.status === 'question') {
        if (isPlayer && mySelected !== null) {
          banner.hidden = false;
          banner.className = 'reveal-banner';
          $('live-verdict-title').textContent = t('stampLocked');
          $('live-verdict-detail').textContent = t('waitingReveal');
          $('live-host-controls').hidden = true;
        } else {
          banner.hidden = true;
        }
        standingsBox.hidden = true;

        // Live synchronized countdown based on server clock delta
        const clockOffset = Date.now() - room.serverNow;
        const durMs = q.durationSec * 1000;
        const timerBar = $('live-timer-bar');
        const timerNum = $('live-hud-timer');
        const tickLive = () => {
          if (!state.live.room || state.live.room.status !== 'question') return;
          const estServerNow = Date.now() - clockOffset;
          const remMs = Math.max(0, q.endsAt - estServerNow);
          timerNum.textContent = String(Math.ceil(remMs / 1000));
          timerBar.style.setProperty('--timer-progress', (remMs / durMs).toFixed(4));
          timerBar.classList.toggle('is-urgent', remMs <= 5000);
          if (remMs > 0) {
            state.live.rafId = requestAnimationFrame(tickLive);
          }
        };
        tickLive();
      } else {
        // Reveal state
        $('live-hud-timer').textContent = '0';
        banner.hidden = false;
        if (isPlayer && room.me && room.me.lastResult) {
          const lr = room.me.lastResult;
          banner.className = `reveal-banner ${lr.isCorrect ? 'is-right' : 'is-wrong'}`;
          $('live-verdict-title').textContent = lr.isCorrect
            ? t('verdictCorrect', lr.pointsEarned)
            : lr.answered
            ? t('verdictWrong')
            : t('verdictTimeout');
        } else {
          banner.className = 'reveal-banner is-right';
          $('live-verdict-title').textContent = t('stampCorrect');
        }
        $('live-verdict-detail').textContent = t('correctAnswerIs', q.correctText || '');
        $('live-host-controls').hidden = !isHost;
        $('btn-host-next').textContent =
          room.currentIndex + 1 >= room.totalQuestions ? t('btnShowResults') : t('btnNextQuestion');

        standingsBox.hidden = room.leaderboard.length === 0;
        $('live-standings-body').innerHTML = room.leaderboard
          .slice(0, 8)
          .map(
            (p) => `
          <tr>
            <td class="num">${p.rank}</td>
            <td>${escapeHtml(p.nickname)}</td>
            <td class="num">${p.correctCount}</td>
            <td class="num">${p.score}</td>
          </tr>`
          )
          .join('');
      }
      return;
    }

    if (room.status === 'finished') {
      $('live-hud-timer').textContent = '0';
      $('live-finished-sub').textContent = room.quizTitle;
      $('live-final-leaderboard').innerHTML = room.leaderboard
        .map(
          (p) => `
        <tr>
          <td class="num">${p.rank}</td>
          <td>${escapeHtml(p.nickname)}</td>
          <td class="num">${p.correctCount} / ${room.totalQuestions}</td>
          <td class="num">${p.score}</td>
        </tr>`
        )
        .join('');

      const revList = $('live-review-list');
      if (room.myReview) {
        const mistakes = room.myReview.filter((item) => !item.isCorrect);
        if (mistakes.length === 0) {
          revList.innerHTML = `<div class="perfect-sheet"><h3>${escapeHtml(t('perfectTitle'))}</h3><p>${escapeHtml(t('perfectBody'))}</p></div>`;
        } else {
          revList.innerHTML = mistakes
            .map(
              (item) => `
            <article class="review-item">
              <div class="review-item__head">
                <span class="question-num num">${escapeHtml(t('bankQuestionNum', item.number))}</span>
                <span class="review-badge review-badge--wrong">${escapeHtml(t('badgeMistake'))}</span>
              </div>
              <p class="review-item__q">${escapeHtml(item.question)}</p>
              <div class="review-item__grid">
                <div class="review-answer-well">
                  <small>${escapeHtml(t('yourAnswerLabel'))}</small>
                  <strong>${escapeHtml(item.yourAnswer || t('noAnswerTimeout'))}</strong>
                </div>
                <div class="review-answer-well review-answer-well--correct">
                  <small>${escapeHtml(t('correctAnswerLabel'))}</small>
                  <strong>✓ ${escapeHtml(item.correctAnswer)}</strong>
                </div>
              </div>
            </article>`
            )
            .join('');
        }
      } else if (room.hostSummary) {
        revList.innerHTML = room.hostSummary
          .map(
            (item) => `
          <article class="review-item">
            <div class="review-item__head">
              <span class="question-num num">${escapeHtml(t('bankQuestionNum', item.number))}</span>
              <span class="unit-note num">${escapeHtml(t('hostReviewAccuracy', item.rightCount, item.wrongCount))}</span>
            </div>
            <p class="review-item__q">${escapeHtml(item.question)}</p>
            <div class="review-answer-well review-answer-well--correct">
              <small>${escapeHtml(t('correctAnswerLabel'))}</small>
              <strong>✓ ${escapeHtml(item.correctAnswer)}</strong>
            </div>
          </article>`
          )
          .join('');
      }
    }
  }

  // -------------------------------------------------------------------------
  // Event Listeners
  // -------------------------------------------------------------------------
  function bindEvents() {
    // Top navigation
    document.querySelectorAll('[data-nav]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        const target = el.dataset.nav;
        if (target === 'create') {
          resetCreatorDraft(null);
        }
        showView(target);
      });
    });

    // Language switch
    document.querySelectorAll('input[name="ui-lang"]').forEach((radio) => {
      radio.addEventListener('change', () => {
        state.lang = radio.value;
        localStorage.setItem('quizwerk_lang', state.lang);
        applyLanguage();
      });
    });

    $('btn-open-creator').addEventListener('click', () => {
      resetCreatorDraft(null);
      showView('create');
    });

    document.querySelector('[data-action="go-create"]')?.addEventListener('click', () => {
      resetCreatorDraft(null);
      showView('create');
    });

    $('btn-retry-quizzes').addEventListener('click', fetchQuizzes);
    $('btn-undo-delete').addEventListener('click', undoDeleteQuiz);

    // Quiz row actions (Solo, Live, Edit, Delete)
    $('quizzes-list').addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-quiz-action]');
      if (!btn || btn.disabled) return;
      const action = btn.dataset.quizAction;
      const id = btn.dataset.id;
      const errEl = $('quiz-action-error');
      errEl.textContent = '';
      errEl.className = 'field-help';

      btn.disabled = true;
      btn.setAttribute('aria-busy', 'true');
      try {
        if (action === 'solo' || action === 'live') {
          await openSetupForQuiz(id, action);
        } else if (action === 'edit') {
          const full = await loadFullQuiz(id);
          resetCreatorDraft(full);
          showView('create');
        } else if (action === 'delete') {
          await handleDeleteQuiz(id);
        }
      } catch (err) {
        errEl.className = 'field-help is-error';
        errEl.textContent = err.message;
      } finally {
        btn.disabled = false;
        btn.removeAttribute('aria-busy');
      }
    });

    // Quick join & full join forms
    $('quick-join-form').addEventListener('submit', (e) => {
      e.preventDefault();
      playerJoinLiveRoom($('quick-pin').value, $('quick-nick').value, $('quick-pin'), $('quick-pin-help'));
    });

    $('full-join-form').addEventListener('submit', (e) => {
      e.preventDefault();
      playerJoinLiveRoom($('join-pin').value, $('join-nick').value, $('join-pin'), $('join-pin-help'));
    });

    // Creator events
    $('docx-file-input').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) handleDocxUpload(file);
      e.target.value = '';
    });

    $('btn-parse-text').addEventListener('click', handlePasteTextImport);
    $('btn-new-blank').addEventListener('click', () => {
      const hasContent =
        $('quiz-title-input').value.trim().length > 0 ||
        state.draft.questions.length > 1 ||
        (state.draft.questions[0] && state.draft.questions[0].question.trim().length > 0);
      if (hasContent) {
        state.clearedDraftBackup = {
          id: state.draft.id,
          title: $('quiz-title-input').value,
          description: $('quiz-desc-input').value,
          defaultDuration: Number($('quiz-duration-input').value) || 20,
          questions: JSON.parse(JSON.stringify(state.draft.questions))
        };
        state.deletedBackup = null;
        if (state.undoTimer) clearTimeout(state.undoTimer);
        $('undo-msg').textContent = t('draftClearedMsg');
        $('undo-bar').hidden = false;
        state.undoTimer = setTimeout(() => {
          $('undo-bar').hidden = true;
          state.clearedDraftBackup = null;
        }, 8000);
      }
      resetCreatorDraft(null);
    });
    $('btn-save-quiz').addEventListener('click', saveQuizFromCreator);

    $('quiz-duration-input').addEventListener('input', (e) => {
      state.draft.defaultDuration = Number(e.target.value) || 20;
    });

    $('editor-search').addEventListener('input', (e) => {
      state.editorFilter = e.target.value;
      state.editorPage = 1;
      renderEditorQuestions();
    });

    $('btn-add-question').addEventListener('click', () => {
      const nextNum = state.draft.questions.length + 1;
      state.draft.questions.push(makeBlankQuestion(nextNum));
      state.editorFilter = '';
      $('editor-search').value = '';
      state.editorPage = Math.ceil(state.draft.questions.length / state.editorPageSize);
      renderEditorQuestions();
    });

    $('btn-page-prev').addEventListener('click', () => {
      if (state.editorPage > 1) {
        state.editorPage--;
        renderEditorQuestions();
      }
    });

    $('btn-page-next').addEventListener('click', () => {
      state.editorPage++;
      renderEditorQuestions();
    });

    $('editor-questions-list').addEventListener('input', (e) => {
      const tEl = e.target;
      const qIdx = Number(tEl.dataset.qidx);
      const q = state.draft.questions[qIdx];
      if (!q) return;

      if (tEl.dataset.edInput === 'q-stem') {
        q.question = tEl.value;
      } else if (tEl.dataset.edInput === 'q-dur') {
        q.durationSec = tEl.value ? Number(tEl.value) : null;
      } else if (tEl.dataset.edInput === 'opt-text') {
        const oIdx = Number(tEl.dataset.oidx);
        if (q.options[oIdx]) q.options[oIdx].text = tEl.value;
      }
    });

    $('editor-questions-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-ed-action]');
      if (!btn) return;
      const action = btn.dataset.edAction;
      const qIdx = Number(btn.dataset.qidx);
      const q = state.draft.questions[qIdx];
      if (!q) return;

      if (action === 'mark-correct') {
        const oIdx = Number(btn.dataset.oidx);
        q.options.forEach((o, i) => {
          o.isCorrect = i === oIdx;
        });
        renderEditorQuestions();
      } else if (action === 'add-opt' && q.options.length < 6) {
        q.options.push({ text: '', isCorrect: false });
        renderEditorQuestions();
      } else if (action === 'del-opt' && q.options.length > 2) {
        const oIdx = Number(btn.dataset.oidx);
        q.options.splice(oIdx, 1);
        if (!q.options.some((o) => o.isCorrect)) q.options[0].isCorrect = true;
        renderEditorQuestions();
      } else if (action === 'del-q' && state.draft.questions.length > 1) {
        state.draft.questions.splice(qIdx, 1);
        renderEditorQuestions();
      }
    });

    // Session setup configurator
    document.querySelectorAll('.preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sec = Number(btn.dataset.sec);
        $('setup-duration-custom').value = sec;
        syncDurationPresetButtons(sec);
      });
    });

    $('setup-duration-custom').addEventListener('input', (e) => {
      syncDurationPresetButtons(e.target.value);
    });

    // Auto-select radio when clicking inside its number input
    $('setup-random-count').addEventListener('focus', () => {
      document.querySelector('input[name="subset-mode"][value="random"]').checked = true;
    });
    $('setup-range-from').addEventListener('focus', () => {
      document.querySelector('input[name="subset-mode"][value="range"]').checked = true;
    });
    $('setup-range-to').addEventListener('focus', () => {
      document.querySelector('input[name="subset-mode"][value="range"]').checked = true;
    });

    $('btn-cancel-setup').addEventListener('click', () => showView('quizzes'));

    $('session-setup-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const { quiz, mode } = state.setupTarget;
      if (!quiz) return;
      const cfg = collectSetupConfig();
      const launchBtn = $('btn-launch-session');
      const errEl = $('setup-launch-error');
      errEl.textContent = '';
      errEl.className = 'field-help form-launch-help';

      if (mode === 'solo') {
        const deck = buildClientDeck(quiz, cfg);
        startSoloWithDeck(quiz.title, deck, quiz, cfg);
      } else {
        launchBtn.disabled = true;
        launchBtn.setAttribute('aria-busy', 'true');
        try {
          await hostCreateLiveRoom(quiz.id, cfg);
        } catch (err) {
          errEl.className = 'field-help form-launch-help is-error';
          errEl.textContent = err.message;
        } finally {
          launchBtn.disabled = false;
          launchBtn.removeAttribute('aria-busy');
        }
      }
    });

    // Solo Arena interactions + Keyboard shortcuts
    $('solo-options-grid').addEventListener('click', (e) => {
      const tile = e.target.closest('[data-solo-opt]');
      if (!tile || tile.disabled) return;
      submitSoloAnswer(Number(tile.dataset.soloOpt));
    });

    $('btn-solo-next').addEventListener('click', () => {
      presentSoloQuestion(state.solo.index + 1);
    });

    $('btn-solo-finish-early').addEventListener('click', finishSoloQuiz);

    document.addEventListener('keydown', (e) => {
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;

      if (state.view === 'solo') {
        if (state.solo.phase === 'question' && e.key >= '1' && e.key <= '6') {
          const idx = Number(e.key) - 1;
          if (idx < state.solo.deck[state.solo.index].options.length) {
            e.preventDefault();
            submitSoloAnswer(idx);
          }
        } else if (state.solo.phase === 'reveal' && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          presentSoloQuestion(state.solo.index + 1);
        }
      } else if (state.view === 'live' && state.live.room) {
        const room = state.live.room;
        if (room.role === 'player' && room.status === 'question' && room.me && room.me.selectedOption === null) {
          if (e.key >= '1' && e.key <= '6') {
            const idx = Number(e.key) - 1;
            if (room.currentQuestion && idx < room.currentQuestion.options.length) {
              e.preventDefault();
              sendLivePlayerAnswer(idx);
            }
          }
        }
      }
    });

    // Results screen actions
    document.querySelectorAll('[data-review-filter]').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.solo.reviewFilter = tab.dataset.reviewFilter;
        renderSoloResults();
      });
    });

    $('btn-results-home').addEventListener('click', () => showView('quizzes'));

    $('btn-results-replay').addEventListener('click', () => {
      if (state.solo.sourceQuiz && state.solo.lastConfig) {
        const deck = buildClientDeck(state.solo.sourceQuiz, state.solo.lastConfig);
        startSoloWithDeck(state.solo.quizTitle, deck, state.solo.sourceQuiz, state.solo.lastConfig);
      } else {
        showView('quizzes');
      }
    });

    $('btn-retry-wrong').addEventListener('click', () => {
      const wrongRaw = state.solo.history.filter((h) => !h.isCorrect).map((h) => h.rawQuestion);
      if (!wrongRaw.length) return;
      const cfg = state.solo.lastConfig || { durationSec: 20, shuffleOptions: true, autoNext: false };
      const retryDeck = buildClientDeck({ questions: wrongRaw, defaultDuration: cfg.durationSec }, {
        ...cfg,
        subsetMode: 'all'
      });
      startSoloWithDeck(state.solo.quizTitle, retryDeck, state.solo.sourceQuiz, cfg);
    });

    // Live Room interactions
    $('btn-copy-join-link').addEventListener('click', async () => {
      const txt = $('live-join-url').textContent;
      if (!txt) return;
      try {
        await navigator.clipboard.writeText(txt);
        const btn = $('btn-copy-join-link');
        btn.textContent = t('btnCopied');
        setTimeout(() => {
          btn.textContent = t('btnCopyLink');
        }, 2000);
      } catch (_) {
        // Ignore clipboard denial
      }
    });

    $('btn-host-start').addEventListener('click', async () => {
      if (!state.live.pin) return;
      await fetch(`/api/rooms/${state.live.pin}/start`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ hostToken: state.live.token })
      });
    });

    $('btn-host-reveal-now').addEventListener('click', async () => {
      if (!state.live.pin) return;
      await fetch(`/api/rooms/${state.live.pin}/reveal`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ hostToken: state.live.token })
      });
    });

    $('btn-host-next').addEventListener('click', async () => {
      if (!state.live.pin) return;
      await fetch(`/api/rooms/${state.live.pin}/next`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ hostToken: state.live.token })
      });
    });

    $('live-options-grid').addEventListener('click', (e) => {
      const tile = e.target.closest('[data-live-opt]');
      if (!tile || tile.disabled) return;
      sendLivePlayerAnswer(Number(tile.dataset.liveOpt));
    });

    $('btn-leave-live').addEventListener('click', () => {
      disconnectLiveStream();
      showView('quizzes');
    });

    $('btn-live-error-back')?.addEventListener('click', () => {
      disconnectLiveStream();
      showView('quizzes');
    });

    $('btn-live-done-home').addEventListener('click', () => {
      disconnectLiveStream();
      showView('quizzes');
    });
  }

  async function sendLivePlayerAnswer(optionIndex) {
    if (!state.live.pin || !state.live.token) return;
    await fetch(`/api/rooms/${state.live.pin}/answer`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ playerToken: state.live.token, optionIndex })
    });
  }

  // -------------------------------------------------------------------------
  // Bootstrap
  // -------------------------------------------------------------------------
  async function init() {
    const savedNick = localStorage.getItem('quizwerk_nickname') || '';
    if (savedNick) {
      $('quick-nick').value = savedNick;
      $('join-nick').value = savedNick;
    }

    bindEvents();
    applyLanguage();
    await Promise.all([loadServerInfo(), fetchQuizzes()]);

    // Route from URL query parameters (?pin=123456 or ?room=123456 or ?view=create)
    const params = new URLSearchParams(window.location.search);
    const pinParam = params.get('pin');
    const roomParam = params.get('room');
    const viewParam = params.get('view');

    if (pinParam && /^\d{6}$/.test(pinParam)) {
      $('join-pin').value = pinParam;
      $('quick-pin').value = pinParam;
      showView('join', false);
      $('join-nick').focus();
    } else if (roomParam && /^\d{6}$/.test(roomParam)) {
      const savedTok = sessionStorage.getItem(`quizwerk_room_${roomParam}`);
      if (savedTok) {
        connectToLiveRoom(roomParam, savedTok);
      } else {
        $('join-pin').value = roomParam;
        showView('join', false);
      }
    } else if (viewParam === 'create') {
      resetCreatorDraft(null);
      showView('create', false);
    } else if (viewParam === 'join') {
      showView('join', false);
    }
  }

  init();
})();
