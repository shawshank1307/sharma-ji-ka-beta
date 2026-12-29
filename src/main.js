import { PERSONALITIES, SHARMA_JI_BOSS } from './data/gameData.js';
import {
  renderWeddingCanopySVG,
  renderCrestSVG,
  renderRelativeFaceSVG,
  renderBuffetStallSVG,
} from './art/weddingArt.js';
import {
  unlockAudio,
  setMuted,
  isMuted,
  playStart,
  playPopIn,
  playCorrect,
  playWrong,
  playPhoneCall,
  playTick,
  playBossIntro,
  playVictory,
  playGameOver,
} from './audio/sfx.js';
import {
  SURVIVAL_SECONDS,
  BOSS_STREAK_TARGET,
  createInitialState,
  startNewRun,
  drawNextEncounter,
  enterBossRound,
  submitExcuseChoice,
  handleQuestionTimeout,
  triggerFakePhoneCall,
  advanceClock,
  getEndTitle,
  getSurvivedSeconds,
  buildWhatsAppShareUrl,
} from './engine/gameLogic.js';

const els = {
  canopy: document.getElementById('wedding-canopy'),
  confettiLayer: document.getElementById('confetti-layer'),
  startCrest: document.getElementById('start-crest'),
  screenStart: document.getElementById('screen-start'),
  screenPlay: document.getElementById('screen-play'),
  screenEnd: document.getElementById('screen-end'),
  btnStart: document.getElementById('btn-start'),
  btnMute: document.getElementById('btn-mute'),
  muteButtons: Array.from(document.querySelectorAll('[data-mute-btn]')),
  muteIcons: Array.from(document.querySelectorAll('[data-mute-icon]')),
  muteIcon: document.getElementById('mute-icon'),

  hudIzzatBadge: document.getElementById('hud-izzat-badge'),
  hudIzzatTrack: document.getElementById('hud-izzat-track'),
  hudIzzatFill: document.getElementById('hud-izzat-fill'),
  hudScore: document.getElementById('hud-score'),
  hudCombo: document.getElementById('hud-combo'),
  hudChaatFill: document.getElementById('hud-chaat-fill'),
  hudTimer: document.getElementById('hud-timer'),
  bossBanner: document.getElementById('boss-banner'),
  bossPips: document.getElementById('boss-pips'),

  relativeCard: document.getElementById('relative-card'),
  feedbackChip: document.getElementById('feedback-chip'),
  relativePortrait: document.getElementById('relative-portrait'),
  relativeName: document.getElementById('relative-name'),
  relativeRelation: document.getElementById('relative-relation'),
  personalityClue: document.getElementById('personality-clue'),
  questionText: document.getElementById('question-text'),
  reactionBubble: document.getElementById('reaction-bubble'),
  questionTimerFill: document.getElementById('question-timer-fill'),

  excuseButtons: Array.from(document.querySelectorAll('.excuse-btn')),
  btnFakeCall: document.getElementById('btn-fake-call'),
  fakeCallLabel: document.getElementById('fake-call-label'),

  overlayPhone: document.getElementById('overlay-phone'),
  overlayBoss: document.getElementById('overlay-boss'),
  bossIntroPortrait: document.getElementById('boss-intro-portrait'),

  endStatusKicker: document.getElementById('end-status-kicker'),
  endScore: document.getElementById('end-score'),
  endRankTitle: document.getElementById('end-rank-title'),
  endRankSubtitle: document.getElementById('end-rank-subtitle'),
  statSurvived: document.getElementById('stat-survived'),
  statDodged: document.getElementById('stat-dodged'),
  statCombo: document.getElementById('stat-combo'),
  endSpotlight: document.getElementById('end-spotlight'),
  endVisual: document.getElementById('end-visual'),
  endSpotlightLabel: document.getElementById('end-spotlight-label'),
  endSpotlightName: document.getElementById('end-spotlight-name'),
  endSpotlightQuote: document.getElementById('end-spotlight-quote'),
  btnPlayAgain: document.getElementById('btn-play-again'),
  btnShareWa: document.getElementById('btn-share-wa'),
};

let state = createInitialState();
let rafId = null;
let lastFrameMs = null;
let lastTickSecond = null;
const pendingTimers = new Set();

function scheduleTimer(fn, delayMs) {
  const id = window.setTimeout(() => {
    pendingTimers.delete(id);
    fn();
  }, delayMs);
  pendingTimers.add(id);
  return id;
}

function clearAllTimers() {
  for (const id of pendingTimers) {
    window.clearTimeout(id);
  }
  pendingTimers.clear();
}

function stopLoop() {
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId);
    rafId = null;
  }
  lastFrameMs = null;
}

function showScreen(screenName) {
  els.screenStart.hidden = screenName !== 'start';
  els.screenPlay.hidden = screenName !== 'play';
  els.screenEnd.hidden = screenName !== 'end';
}

function clearFeedbackUI() {
  els.feedbackChip.hidden = true;
  els.feedbackChip.textContent = '';
  els.feedbackChip.className = 'feedback-chip';
  els.reactionBubble.hidden = true;
  els.reactionBubble.textContent = '';
  els.reactionBubble.className = 'reaction-bubble';
  els.relativeCard.classList.remove('is-shake', 'is-pop');
}

function updateHud() {
  const izzatPct = Math.max(0, Math.min(100, Math.round(state.izzat)));
  els.hudIzzatBadge.textContent = `${izzatPct}%`;
  els.hudIzzatFill.style.width = `${izzatPct}%`;
  els.hudIzzatFill.classList.toggle('is-danger', izzatPct <= 35);
  els.hudIzzatTrack.setAttribute('aria-valuenow', String(izzatPct));

  els.hudScore.textContent = String(state.score);
  els.hudCombo.textContent = `x${state.combo}`;

  const elapsed = SURVIVAL_SECONDS - state.survivalRemaining;
  const chaatPct = Math.max(0, Math.min(100, (elapsed / SURVIVAL_SECONDS) * 100));
  els.hudChaatFill.style.width = `${chaatPct.toFixed(1)}%`;

  if (state.phase === 'boss' || state.phase === 'boss_intro') {
    els.hudTimer.textContent = '🚨 BOSS';
    els.bossBanner.hidden = false;
    const filled = '●'.repeat(state.bossStreak);
    const empty = '○'.repeat(Math.max(0, BOSS_STREAK_TARGET - state.bossStreak));
    els.bossPips.textContent = `${filled}${empty}`.split('').join(' ');
    els.bossPips.setAttribute(
      'aria-label',
      `Boss streak ${state.bossStreak} of ${BOSS_STREAK_TARGET}`
    );
  } else {
    const secs = Math.max(0, Math.ceil(state.survivalRemaining));
    els.hudTimer.textContent = `🍲 ${secs}s`;
    els.bossBanner.hidden = true;
  }

  const qPct =
    state.questionTotalSec > 0
      ? Math.max(0, Math.min(100, (state.questionRemainingSec / state.questionTotalSec) * 100))
      : 0;
  els.questionTimerFill.style.width = `${qPct.toFixed(1)}%`;
  els.questionTimerFill.classList.toggle('is-urgent', state.questionRemainingSec <= 2.0);
}

function renderEncounter() {
  const isBoss = state.phase === 'boss';
  const rel = state.currentRelative;
  const q = state.currentQuestion;
  if (!rel || !q) return;

  clearFeedbackUI();
  void els.relativeCard.offsetWidth;
  els.relativeCard.classList.add('is-pop');
  els.relativeCard.classList.toggle('is-boss-card', isBoss);

  els.relativePortrait.innerHTML = renderRelativeFaceSVG(rel.id, 'asking', isBoss);
  els.relativeName.textContent = rel.name;
  els.relativeRelation.textContent = rel.relation;

  if (isBoss) {
    const p = PERSONALITIES[q.personality];
    els.personalityClue.className = 'personality-badge badge-boss';
    els.personalityClue.textContent = `🏆 Boss • ${q.clueTip} (${p.emoji} ${p.label})`;
  } else {
    const p = PERSONALITIES[rel.personality];
    els.personalityClue.className = `personality-badge ${p.badgeClass}`;
    els.personalityClue.textContent = `${p.emoji} ${p.label} • ${p.clueTip}`;
  }

  els.questionText.textContent = `“${q.text}”`;

  els.excuseButtons.forEach((btn, idx) => {
    const opt = state.currentOptions[idx];
    const textEl = btn.querySelector('.excuse-text');
    const cooldownEl = btn.querySelector('.cooldown-pill');
    btn.classList.remove('is-correct', 'is-wrong');
    btn.disabled = false;
    if (opt) {
      textEl.textContent = opt.text;
      cooldownEl.hidden = !opt.onCooldown;
    }
  });

  els.btnFakeCall.disabled = state.fakeCallsLeft <= 0;
  els.fakeCallLabel.textContent = `Fake Phone Call (${state.fakeCallsLeft} left)`;
  lastTickSecond = null;
  updateHud();
}

function showBeatFeedback({ chipText, chipClass, reactionText, reactionClass, mood }) {
  const isBoss = state.phase === 'boss' || state.caughtBy?.isBoss;
  els.relativeCard.classList.remove('is-pop');
  if (state.currentRelative) {
    els.relativePortrait.innerHTML = renderRelativeFaceSVG(
      state.currentRelative.id,
      mood,
      Boolean(isBoss)
    );
  }
  els.feedbackChip.textContent = chipText;
  els.feedbackChip.className = `feedback-chip ${chipClass}`;
  els.feedbackChip.hidden = false;

  els.reactionBubble.textContent = `“${reactionText}”`;
  els.reactionBubble.className = `reaction-bubble ${reactionClass}`;
  els.reactionBubble.hidden = false;

  if (mood === 'caught') {
    els.relativeCard.classList.remove('is-pop');
    void els.relativeCard.offsetWidth;
    els.relativeCard.classList.add('is-shake');
  }
}

function spawnVictoryConfetti() {
  els.confettiLayer.innerHTML = '';
  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const colors = ['#F39221', '#FFD470', '#E86A17', '#A81824', '#136F48'];
  for (let i = 0; i < 24; i += 1) {
    const petal = document.createElement('span');
    petal.className = 'confetti-petal';
    petal.style.left = `${(i * 4.2 + Math.random() * 4) % 98}%`;
    petal.style.background = colors[i % colors.length];
    petal.style.animationDelay = `${(i * 0.08).toFixed(2)}s`;
    els.confettiLayer.appendChild(petal);
  }
}

function finishGame() {
  stopLoop();
  clearAllTimers();
  els.overlayPhone.hidden = true;
  els.overlayBoss.hidden = true;

  const rank = getEndTitle(state.score, state.won);
  els.endScore.textContent = String(state.score);
  els.endRankTitle.textContent = rank.title;
  els.endRankSubtitle.textContent = rank.subtitle;
  els.statSurvived.textContent = `${getSurvivedSeconds(state)}s`;
  els.statDodged.textContent = String(state.dodgedCount);
  els.statCombo.textContent = `x${state.bestCombo}`;

  if (state.won) {
    els.endStatusKicker.textContent = 'CHAAT COUNTER UNLOCKED!';
    els.endSpotlight.classList.add('is-victory');
    els.endVisual.classList.remove('is-portrait');
    els.endVisual.innerHTML = renderBuffetStallSVG();
    els.endSpotlightLabel.textContent = 'SHARMA JI DEFEATED';
    els.endSpotlightName.textContent = 'Chaat & Gulab Jamun Open!';
    els.endSpotlightQuote.textContent = `“${SHARMA_JI_BOSS.victoryLine}”`;
    spawnVictoryConfetti();
    playVictory();
  } else {
    els.confettiLayer.innerHTML = '';
    const catcher = state.caughtBy || {
      relative: state.currentRelative || SHARMA_JI_BOSS,
      line: 'Pakde gaye!',
      isBoss: false,
    };
    els.endStatusKicker.textContent = catcher.isBoss
      ? 'STOPPED AT THE CHAAT GATE!'
      : 'CAUGHT IN THE MANDAP!';
    els.endSpotlight.classList.remove('is-victory');
    els.endVisual.classList.add('is-portrait');
    els.endVisual.innerHTML = renderRelativeFaceSVG(
      catcher.relative.id,
      'caught',
      Boolean(catcher.isBoss)
    );
    els.endSpotlightLabel.textContent = 'CAUGHT BY';
    els.endSpotlightName.textContent = catcher.relative.name;
    els.endSpotlightQuote.textContent = `“${catcher.line}”`;
    playGameOver();
  }

  els.btnShareWa.href = buildWhatsAppShareUrl(state, window.location);
  showScreen('end');
}

function triggerBossIntroFlow() {
  stopLoop();
  state = {
    ...state,
    phase: 'boss_intro',
    survivalRemaining: 0,
    turnLocked: true,
  };
  updateHud();
  els.bossIntroPortrait.innerHTML = renderRelativeFaceSVG('sharma_ji', 'caught', true);
  els.overlayBoss.hidden = false;
  playBossIntro();

  scheduleTimer(() => {
    els.overlayBoss.hidden = true;
    state = enterBossRound(state);
    renderEncounter();
    playPopIn();
    startLoop();
  }, 1500);
}

function proceedAfterBeat() {
  if (state.phase === 'ended') {
    finishGame();
    return;
  }
  if (state.phase === 'playing' && state.survivalRemaining <= 0 && state.izzat > 0) {
    triggerBossIntroFlow();
    return;
  }
  state = drawNextEncounter(state);
  renderEncounter();
  playPopIn();
  startLoop();
}

function onChooseExcuse(optionIndex) {
  if (state.turnLocked || (state.phase !== 'playing' && state.phase !== 'boss')) return;
  unlockAudio();
  stopLoop();

  const result = submitExcuseChoice(state, optionIndex);
  state = result.state;

  els.excuseButtons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === optionIndex) {
      btn.classList.add(result.outcome === 'fooled' ? 'is-correct' : 'is-wrong');
    }
  });
  els.btnFakeCall.disabled = true;

  if (result.outcome === 'fooled') {
    playCorrect(state.combo);
    showBeatFeedback({
      chipText: `+${result.pointsDelta} pts`,
      chipClass: 'is-good',
      reactionText: result.reactionLine,
      reactionClass: 'is-good',
      mood: 'fooled',
    });
  } else {
    playWrong();
    const chipLabel =
      result.outcome === 'caught_repeat'
        ? `Caught! Repeated (${result.izzatDelta} Izzat)`
        : `${result.izzatDelta} Izzat!`;
    showBeatFeedback({
      chipText: chipLabel,
      chipClass: result.outcome === 'caught_repeat' ? 'is-warn' : 'is-bad',
      reactionText: result.reactionLine,
      reactionClass: 'is-bad',
      mood: 'caught',
    });
  }

  updateHud();
  scheduleTimer(proceedAfterBeat, 760);
}

function onQuestionTimedOut() {
  stopLoop();
  const result = handleQuestionTimeout(state);
  state = result.state;

  els.excuseButtons.forEach((btn) => {
    btn.disabled = true;
  });
  els.btnFakeCall.disabled = true;

  playWrong();
  showBeatFeedback({
    chipText: `Time up! ${result.izzatDelta} Izzat`,
    chipClass: 'is-bad',
    reactionText: result.reactionLine,
    reactionClass: 'is-bad',
    mood: 'caught',
  });
  updateHud();
  scheduleTimer(proceedAfterBeat, 760);
}

function onTriggerFakeCall() {
  if (
    state.turnLocked ||
    state.fakeCallsLeft <= 0 ||
    (state.phase !== 'playing' && state.phase !== 'boss')
  ) {
    return;
  }
  unlockAudio();
  stopLoop();

  const res = triggerFakePhoneCall(state);
  if (!res.used) {
    startLoop();
    return;
  }
  state = res.state;
  els.excuseButtons.forEach((btn) => {
    btn.disabled = true;
  });
  els.btnFakeCall.disabled = true;
  els.fakeCallLabel.textContent = `Fake Phone Call (${state.fakeCallsLeft} left)`;
  updateHud();

  playPhoneCall();
  els.overlayPhone.hidden = false;

  scheduleTimer(() => {
    els.overlayPhone.hidden = true;
    proceedAfterBeat();
  }, 850);
}

function tickFrame(nowMs) {
  if (lastFrameMs === null) {
    lastFrameMs = nowMs;
  }
  const deltaSec = Math.min(0.1, Math.max(0, (nowMs - lastFrameMs) / 1000));
  lastFrameMs = nowMs;

  if (!document.hidden && !state.turnLocked && (state.phase === 'playing' || state.phase === 'boss')) {
    const res = advanceClock(state, deltaSec);
    state = res.state;
    updateHud();

    if (state.questionRemainingSec <= 2.0 && state.questionRemainingSec > 0) {
      const secBucket = Math.ceil(state.questionRemainingSec);
      if (secBucket !== lastTickSecond) {
        lastTickSecond = secBucket;
        playTick();
      }
    }

    if (res.triggerBossIntro) {
      triggerBossIntroFlow();
      return;
    }
    if (res.timedOutQuestion) {
      onQuestionTimedOut();
      return;
    }
  }

  rafId = window.requestAnimationFrame(tickFrame);
}

function startLoop() {
  stopLoop();
  if (document.hidden) return;
  lastFrameMs = performance.now();
  rafId = window.requestAnimationFrame(tickFrame);
}

function beginRun() {
  unlockAudio();
  stopLoop();
  clearAllTimers();
  els.confettiLayer.innerHTML = '';
  els.overlayPhone.hidden = true;
  els.overlayBoss.hidden = true;

  state = startNewRun();
  showScreen('play');
  renderEncounter();
  playStart();
  startLoop();
}

function syncMuteButton() {
  const mutedNow = isMuted();
  els.muteButtons.forEach((btn) => {
    btn.setAttribute('aria-pressed', String(mutedNow));
    btn.setAttribute('aria-label', mutedNow ? 'Unmute sound effects' : 'Mute sound effects');
  });
  els.muteIcons.forEach((iconEl) => {
    iconEl.textContent = mutedNow ? '🔇' : '🔊';
  });
}

function toggleMute() {
  unlockAudio();
  setMuted(!isMuted());
  syncMuteButton();
}

function handleKeyDown(event) {
  if (event.metaKey || event.ctrlKey || event.altKey) return;
  const key = event.key.toLowerCase();

  if (key === 'm') {
    toggleMute();
    return;
  }

  if (state.phase === 'playing' || state.phase === 'boss') {
    if (key === '1' || key === '2' || key === '3') {
      event.preventDefault();
      onChooseExcuse(Number(key) - 1);
      return;
    }
    if (key === 'c' || event.code === 'Space') {
      event.preventDefault();
      if (event.code === 'Space' && document.activeElement && document.activeElement.blur) {
        document.activeElement.blur();
      }
      onTriggerFakeCall();
    }
  }
}

function init() {
  els.canopy.innerHTML = renderWeddingCanopySVG();
  els.startCrest.innerHTML = renderCrestSVG();
  syncMuteButton();
  showScreen('start');

  els.btnStart.addEventListener('click', beginRun);
  els.btnPlayAgain.addEventListener('click', beginRun);
  els.muteButtons.forEach((btn) => {
    btn.addEventListener('click', toggleMute);
  });
  els.btnFakeCall.addEventListener('click', onTriggerFakeCall);
  els.excuseButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => onChooseExcuse(idx));
  });

  document.addEventListener('keydown', handleKeyDown);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopLoop();
    } else if (!state.turnLocked && (state.phase === 'playing' || state.phase === 'boss')) {
      startLoop();
    }
  });
}

init();
