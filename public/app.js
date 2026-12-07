'use strict';

(() => {
  // -------------------------------------------------------------------------
  // Bilingual RU / EN Dictionary
  // -------------------------------------------------------------------------
  const I18N = {
    ru: {
      skipToContent: 'Перейти к содержимому',
      navQuizzes: 'Викторины',
      hubTitle: 'Библиотека викторин',
      hubLead: 'Задавайте время на ответ, выбирайте диапазон или случайные вопросы и проходите тренировку с разбором ошибок даже без интернета.',
      emptyQuizzesHead: 'Список викторин пока пуст',
      emptyQuizzesBody: 'В библиотеке пока нет доступных викторин.',
      errorQuizzesHead: 'Не удалось загрузить список викторин',
      btnRetry: 'Повторить загрузку',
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
      footerMeta: 'Автономный тренажер викторин: работает онлайн и офлайн, с таймером и разбором ошибок.',
      // Dynamic strings
      playSolo: 'Начать тренировку',
      exportDocx: 'Word .docx',
      questionsCount: (n) => `${n} вопр.`,
      defaultSecShort: (s) => `${s} с на вопрос`,
      allQuestionsLabel: (n) => `Все вопросы подряд (${n})`,
      setupSoloBtn: 'Запустить одиночную игру',
      bankQuestionNum: (n) => `Вопрос №${n}`,
      verdictCorrect: (pts) => `Верно (+${pts} очков)`,
      verdictWrong: 'Неверный ответ',
      verdictTimeout: 'Время истекло',
      correctAnswerIs: (txt) => `Правильный ответ: ${txt}`,
      stampCorrect: '✓ Правильный ответ',
      stampYourPick: 'Ваш выбор',
      yourAnswerLabel: 'Ваш ответ',
      correctAnswerLabel: 'Правильный ответ',
      noAnswerTimeout: 'Ответ не дан (время вышло)',
      badgeMistake: 'Ошибка',
      badgeRight: 'Верно',
      resultsSubtitle: (title, right, total) => `${title}: правильных ответов ${right} из ${total}.`,
      retryWrongBtnCount: (n) => `Пройти ошибки (${n})`
    },
    en: {
      skipToContent: 'Skip to content',
      navQuizzes: 'Quizzes',
      hubTitle: 'Quiz library',
      hubLead: 'Set per-question timers, pick a range or random sample, and practice quizzes with mistake review—even offline.',
      emptyQuizzesHead: 'No quizzes in the library yet',
      emptyQuizzesBody: 'No quizzes are currently available in the library.',
      errorQuizzesHead: 'Could not load quizzes',
      btnRetry: 'Retry loading',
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
      footerMeta: 'Standalone quiz trainer: works online and offline, with configurable timer and mistake review.',
      playSolo: 'Start quiz',
      exportDocx: 'Word .docx',
      questionsCount: (n) => `${n} Qs`,
      defaultSecShort: (s) => `${s}s per Q`,
      allQuestionsLabel: (n) => `All questions in order (${n})`,
      setupSoloBtn: 'Start solo quiz',
      bankQuestionNum: (n) => `Question #${n}`,
      verdictCorrect: (pts) => `Correct (+${pts} pts)`,
      verdictWrong: 'Incorrect answer',
      verdictTimeout: 'Time expired',
      correctAnswerIs: (txt) => `Correct answer: ${txt}`,
      stampCorrect: '✓ Correct answer',
      stampYourPick: 'Your pick',
      yourAnswerLabel: 'Your answer',
      correctAnswerLabel: 'Correct answer',
      noAnswerTimeout: 'No answer (time expired)',
      badgeMistake: 'Wrong',
      badgeRight: 'Correct',
      resultsSubtitle: (title, right, total) => `${title}: ${right} of ${total} answered correctly.`,
      retryWrongBtnCount: (n) => `Retry mistakes (${n})`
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
    quizzes: [],
    quizzesById: new Map(),

    // Session configurator target
    setupQuiz: null,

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
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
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
  const SCREENS = ['quizzes', 'setup', 'solo', 'results'];

  function showView(name) {
    state.view = name;
    for (const s of SCREENS) {
      const el = $(`view-${s}`);
      if (el) el.hidden = s !== name;
    }
    document.querySelectorAll('.topnav__link').forEach((btn) => {
      btn.classList.toggle('is-current', btn.dataset.nav === name);
    });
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
    if (state.view === 'results') renderSoloResults();
  }

  // -------------------------------------------------------------------------
  // Static Quiz Library Loading & Rendering
  // -------------------------------------------------------------------------
  function loadStaticQuizzes() {
    const loadingEl = $('quizzes-loading');
    const emptyEl = $('quizzes-empty');
    const errorEl = $('quizzes-error');
    const listEl = $('quizzes-list');

    loadingEl.hidden = true;
    emptyEl.hidden = true;
    errorEl.hidden = true;
    listEl.hidden = true;

    const rawList = Array.isArray(window.QUIZWERK_DATA) ? window.QUIZWERK_DATA : null;
    if (!rawList) {
      errorEl.hidden = false;
      $('quizzes-error-msg').textContent = 'Quiz data bundle (quizzes-data.js) failed to load.';
      return;
    }

    state.quizzesById = new Map();
    state.quizzes = rawList.map((q) => {
      state.quizzesById.set(q.id, q);
      return {
        id: q.id,
        title: q.title,
        description: q.description || '',
        defaultDuration: q.defaultDuration || 20,
        questionCount: Array.isArray(q.questions) ? q.questions.length : 0
      };
    });

    renderQuizList();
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
          <a class="btn btn--sm" href="./exports/${encodeURIComponent(q.id)}.docx" download>${escapeHtml(t('exportDocx'))}</a>
        </div>
      </article>`
      )
      .join('');
  }

  // -------------------------------------------------------------------------
  // Session Setup Configurator (Duration, Subset, Shuffling)
  // -------------------------------------------------------------------------
  function openSetupForQuiz(quizId) {
    const quiz = state.quizzesById.get(quizId);
    if (!quiz) throw new Error('Quiz not found.');
    state.setupQuiz = quiz;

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

    $('setup-autonext-row').hidden = false;
    $('btn-launch-session').textContent = t('setupSoloBtn');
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
  // Event Listeners
  // -------------------------------------------------------------------------
  function bindEvents() {
    // Top navigation
    document.querySelectorAll('[data-nav]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        stopSoloTimers();
        showView(el.dataset.nav);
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

    $('btn-retry-quizzes').addEventListener('click', loadStaticQuizzes);

    // Quiz row actions (Solo)
    $('quizzes-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-quiz-action]');
      if (!btn || btn.disabled) return;
      const action = btn.dataset.quizAction;
      const id = btn.dataset.id;
      const errEl = $('quiz-action-error');
      errEl.textContent = '';
      errEl.className = 'field-help';

      try {
        if (action === 'solo') {
          openSetupForQuiz(id);
        }
      } catch (err) {
        errEl.className = 'field-help is-error';
        errEl.textContent = err.message;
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

    $('session-setup-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const quiz = state.setupQuiz;
      if (!quiz) return;
      const cfg = collectSetupConfig();
      const errEl = $('setup-launch-error');
      errEl.textContent = '';
      errEl.className = 'field-help form-launch-help';

      const deck = buildClientDeck(quiz, cfg);
      startSoloWithDeck(quiz.title, deck, quiz, cfg);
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
  }

  // -------------------------------------------------------------------------
  // Bootstrap
  // -------------------------------------------------------------------------
  function init() {
    bindEvents();
    loadStaticQuizzes();
    applyLanguage();

    if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.protocol === 'http:')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // Offline caching unavailable in restricted contexts
      });
    }
  }

  init();
})();
