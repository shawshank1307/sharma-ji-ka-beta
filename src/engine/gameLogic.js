import {
  RELATIVES,
  QUESTIONS,
  EXCUSES,
  SHARMA_JI_BOSS,
  END_TITLES,
  WHATSAPP_TEMPLATES,
} from '../data/gameData.js';

export const SURVIVAL_SECONDS = 60;
export const INITIAL_IZZAT = 100;
export const MAX_IZZAT = 100;
export const COOLDOWN_TURNS = 3;
export const BOSS_STREAK_TARGET = 3;
export const WRONG_IZZAT_LOSS = 22;
export const REUSE_IZZAT_LOSS = 25;
export const BOSS_IZZAT_LOSS = 25;
export const FAKE_CALL_POINTS = 120;

export function shuffleArray(items, rng = Math.random) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function getQuestionDuration(elapsedSeconds, isBoss = false) {
  if (isBoss) return 4.5;
  if (elapsedSeconds < 20) return 6.5;
  if (elapsedSeconds < 40) return 5.2;
  return 4.0;
}

export function nextFromQueue(queue, sourceItems, lastId, rng = Math.random) {
  let workingQueue = queue;
  if (!workingQueue || workingQueue.length === 0) {
    workingQueue = shuffleArray(sourceItems, rng);
    if (workingQueue.length > 1 && workingQueue[0].id === lastId) {
      const swapIdx = 1 + Math.floor(rng() * (workingQueue.length - 1));
      [workingQueue[0], workingQueue[swapIdx]] = [workingQueue[swapIdx], workingQueue[0]];
    }
  }
  const [nextItem, ...restQueue] = workingQueue;
  return { nextItem, restQueue };
}

export function generateExcuseOptions(
  targetPersonality,
  topic,
  recentExcuseIds = [],
  rng = Math.random
) {
  const activeCooldownIds = recentExcuseIds.slice(-COOLDOWN_TURNS);
  const cooldownSet = new Set(activeCooldownIds);

  const topicFreshMatches = EXCUSES.filter(
    (ex) => ex.bestFor === targetPersonality && !cooldownSet.has(ex.id) && ex.topics.includes(topic)
  );
  const anyFreshMatches = EXCUSES.filter(
    (ex) => ex.bestFor === targetPersonality && !cooldownSet.has(ex.id)
  );
  const winnerPool = topicFreshMatches.length > 0 ? topicFreshMatches : anyFreshMatches;
  if (winnerPool.length === 0) {
    throw new Error(`No fresh matching excuse found for personality=${targetPersonality}`);
  }
  const winner = winnerPool[Math.floor(rng() * winnerPool.length)];

  const decoys = [];
  const usedIds = new Set([winner.id]);

  // Occasionally include 1 recently used excuse as a realistic memory trap
  if (activeCooldownIds.length > 0 && rng() < 0.45) {
    const trapPool = EXCUSES.filter((ex) => cooldownSet.has(ex.id) && !usedIds.has(ex.id));
    if (trapPool.length > 0) {
      const topicTraps = trapPool.filter((ex) => ex.topics.includes(topic));
      const chosenTrapPool = topicTraps.length > 0 ? topicTraps : trapPool;
      const trap = chosenTrapPool[Math.floor(rng() * chosenTrapPool.length)];
      decoys.push(trap);
      usedIds.add(trap.id);
    }
  }

  const freshDecoyTopic = shuffleArray(
    EXCUSES.filter(
      (ex) =>
        ex.bestFor !== targetPersonality &&
        !cooldownSet.has(ex.id) &&
        !usedIds.has(ex.id) &&
        ex.topics.includes(topic)
    ),
    rng
  );
  const freshDecoyOther = shuffleArray(
    EXCUSES.filter(
      (ex) =>
        ex.bestFor !== targetPersonality &&
        !cooldownSet.has(ex.id) &&
        !usedIds.has(ex.id) &&
        !ex.topics.includes(topic)
    ),
    rng
  );

  for (const candidate of [...freshDecoyTopic, ...freshDecoyOther]) {
    if (decoys.length >= 2) break;
    decoys.push(candidate);
    usedIds.add(candidate.id);
  }

  if (decoys.length < 2) {
    const emergencyPool = shuffleArray(
      EXCUSES.filter((ex) => !usedIds.has(ex.id)),
      rng
    );
    for (const candidate of emergencyPool) {
      if (decoys.length >= 2) break;
      decoys.push(candidate);
      usedIds.add(candidate.id);
    }
  }

  return shuffleArray([winner, ...decoys], rng).map((ex) => ({
    ...ex,
    onCooldown: cooldownSet.has(ex.id),
  }));
}

export function createInitialState() {
  return {
    phase: 'start',
    score: 0,
    izzat: INITIAL_IZZAT,
    survivalRemaining: SURVIVAL_SECONDS,
    combo: 0,
    bestCombo: 0,
    dodgedCount: 0,
    fakeCallsLeft: 1,
    recentExcuseIds: [],
    bossStreak: 0,
    relativeQueue: [],
    questionQueue: [],
    bossQuestionQueue: [],
    lastRelativeId: null,
    lastQuestionId: null,
    lastBossQuestionId: null,
    currentRelative: null,
    currentQuestion: null,
    currentOptions: [],
    questionTotalSec: 6.5,
    questionRemainingSec: 6.5,
    won: false,
    caughtBy: null,
    turnLocked: false,
  };
}

export function drawNextEncounter(state, rng = Math.random) {
  if (state.phase === 'boss') {
    const { nextItem: nextBossQ, restQueue: nextBossQueue } = nextFromQueue(
      state.bossQuestionQueue,
      SHARMA_JI_BOSS.questions,
      state.lastBossQuestionId,
      rng
    );
    const options = generateExcuseOptions(
      nextBossQ.personality,
      nextBossQ.topic,
      state.recentExcuseIds,
      rng
    );
    const duration = getQuestionDuration(SURVIVAL_SECONDS, true);
    return {
      ...state,
      bossQuestionQueue: nextBossQueue,
      lastBossQuestionId: nextBossQ.id,
      currentRelative: SHARMA_JI_BOSS,
      currentQuestion: nextBossQ,
      currentOptions: options,
      questionTotalSec: duration,
      questionRemainingSec: duration,
      turnLocked: false,
    };
  }

  const { nextItem: nextRel, restQueue: nextRelQueue } = nextFromQueue(
    state.relativeQueue,
    RELATIVES,
    state.lastRelativeId,
    rng
  );
  const { nextItem: nextQ, restQueue: nextQQueue } = nextFromQueue(
    state.questionQueue,
    QUESTIONS,
    state.lastQuestionId,
    rng
  );
  const options = generateExcuseOptions(
    nextRel.personality,
    nextQ.topic,
    state.recentExcuseIds,
    rng
  );
  const elapsed = SURVIVAL_SECONDS - state.survivalRemaining;
  const duration = getQuestionDuration(elapsed, false);

  return {
    ...state,
    relativeQueue: nextRelQueue,
    questionQueue: nextQQueue,
    lastRelativeId: nextRel.id,
    lastQuestionId: nextQ.id,
    currentRelative: nextRel,
    currentQuestion: nextQ,
    currentOptions: options,
    questionTotalSec: duration,
    questionRemainingSec: duration,
    turnLocked: false,
  };
}

export function startNewRun(rng = Math.random) {
  const base = {
    ...createInitialState(),
    phase: 'playing',
  };
  return drawNextEncounter(base, rng);
}

export function enterBossRound(state, rng = Math.random) {
  const bossReady = {
    ...state,
    phase: 'boss',
    survivalRemaining: 0,
    bossStreak: 0,
    turnLocked: false,
  };
  return drawNextEncounter(bossReady, rng);
}

export function submitExcuseChoice(state, optionIndex) {
  const chosen = state.currentOptions[optionIndex];
  if (!chosen) {
    throw new Error(`Invalid option index ${optionIndex}`);
  }

  const isBoss = state.phase === 'boss';
  const activeCooldown = state.recentExcuseIds.slice(-COOLDOWN_TURNS);
  const isRepeated = activeCooldown.includes(chosen.id);
  const nextRecentIds = [...state.recentExcuseIds, chosen.id].slice(-COOLDOWN_TURNS);
  const targetPersonality = isBoss
    ? state.currentQuestion.personality
    : state.currentRelative.personality;

  let nextState = {
    ...state,
    recentExcuseIds: nextRecentIds,
    turnLocked: true,
  };

  let outcome;
  let pointsDelta = 0;
  let izzatDelta = 0;
  let reactionLine = '';

  if (isRepeated) {
    outcome = 'caught_repeat';
    izzatDelta = -REUSE_IZZAT_LOSS;
    nextState.combo = 0;
    nextState.izzat = Math.max(0, state.izzat - REUSE_IZZAT_LOSS);
    if (isBoss) nextState.bossStreak = 0;
    reactionLine = chosen.reuseCaughtLine;
  } else if (chosen.bestFor === targetPersonality) {
    outcome = 'fooled';
    const nextCombo = state.combo + 1;
    const speedRatio =
      state.questionTotalSec > 0
        ? Math.max(0, Math.min(1, state.questionRemainingSec / state.questionTotalSec))
        : 0;
    const speedBonus = Math.round(speedRatio * 40);
    pointsDelta = 100 + speedBonus + Math.min(nextCombo, 6) * 15;
    nextState.combo = nextCombo;
    nextState.bestCombo = Math.max(state.bestCombo, nextCombo);
    nextState.dodgedCount = state.dodgedCount + 1;
    nextState.score = state.score + pointsDelta;
    if (isBoss) {
      nextState.bossStreak = state.bossStreak + 1;
    }
    reactionLine =
      isBoss && nextState.bossStreak >= BOSS_STREAK_TARGET
        ? SHARMA_JI_BOSS.victoryLine
        : chosen.successReaction;
  } else {
    outcome = 'wrong';
    izzatDelta = isBoss ? -BOSS_IZZAT_LOSS : -WRONG_IZZAT_LOSS;
    nextState.combo = 0;
    nextState.izzat = Math.max(0, state.izzat + izzatDelta);
    if (isBoss) nextState.bossStreak = 0;
    reactionLine = isBoss ? SHARMA_JI_BOSS.caughtLine : chosen.wrongReaction;
  }

  if (nextState.izzat <= 0) {
    nextState.phase = 'ended';
    nextState.won = false;
    nextState.caughtBy = {
      relative: isBoss ? SHARMA_JI_BOSS : state.currentRelative,
      line: reactionLine,
      isBoss,
    };
  } else if (isBoss && nextState.bossStreak >= BOSS_STREAK_TARGET) {
    nextState.phase = 'ended';
    nextState.won = true;
    nextState.caughtBy = null;
  }

  return {
    state: nextState,
    outcome,
    pointsDelta,
    izzatDelta,
    reactionLine,
    chosenExcuse: chosen,
  };
}

export function handleQuestionTimeout(state) {
  const isBoss = state.phase === 'boss';
  const izzatDelta = isBoss ? -BOSS_IZZAT_LOSS : -WRONG_IZZAT_LOSS;
  const nextIzzat = Math.max(0, state.izzat + izzatDelta);
  const reactionLine = isBoss
    ? SHARMA_JI_BOSS.caughtLine
    : 'Itni der chup rahe toh pakde gaye beta! Jawab do!';

  let nextState = {
    ...state,
    combo: 0,
    izzat: nextIzzat,
    bossStreak: isBoss ? 0 : state.bossStreak,
    turnLocked: true,
  };

  if (nextIzzat <= 0) {
    nextState.phase = 'ended';
    nextState.won = false;
    nextState.caughtBy = {
      relative: isBoss ? SHARMA_JI_BOSS : state.currentRelative,
      line: reactionLine,
      isBoss,
    };
  }

  return {
    state: nextState,
    outcome: 'timeout',
    pointsDelta: 0,
    izzatDelta,
    reactionLine,
  };
}

export function triggerFakePhoneCall(state) {
  if (state.fakeCallsLeft <= 0) {
    return { used: false, state };
  }
  const isBoss = state.phase === 'boss';
  const nextBossStreak = isBoss ? state.bossStreak + 1 : state.bossStreak;
  const nextState = {
    ...state,
    fakeCallsLeft: state.fakeCallsLeft - 1,
    score: state.score + FAKE_CALL_POINTS,
    dodgedCount: state.dodgedCount + 1,
    bossStreak: nextBossStreak,
    turnLocked: true,
  };

  if (isBoss && nextBossStreak >= BOSS_STREAK_TARGET) {
    nextState.phase = 'ended';
    nextState.won = true;
    nextState.caughtBy = null;
  }

  return {
    used: true,
    state: nextState,
    pointsDelta: FAKE_CALL_POINTS,
    reactionLine: isBoss
      ? 'Arre urgent CEO call aa gayi uncle, ek second!'
      : 'Excuse me, urgent office call aa rahi hai!',
  };
}

export function advanceClock(state, deltaSec) {
  if (state.turnLocked || (state.phase !== 'playing' && state.phase !== 'boss')) {
    return { state, triggerBossIntro: false, timedOutQuestion: false };
  }
  const nextSurvival =
    state.phase === 'playing'
      ? Math.max(0, state.survivalRemaining - deltaSec)
      : state.survivalRemaining;
  const nextQuestionRem = Math.max(0, state.questionRemainingSec - deltaSec);

  const nextState = {
    ...state,
    survivalRemaining: nextSurvival,
    questionRemainingSec: nextQuestionRem,
  };

  if (state.phase === 'playing' && nextSurvival <= 0 && state.izzat > 0) {
    return { state: nextState, triggerBossIntro: true, timedOutQuestion: false };
  }
  if (nextQuestionRem <= 0) {
    return { state: nextState, triggerBossIntro: false, timedOutQuestion: true };
  }
  return { state: nextState, triggerBossIntro: false, timedOutQuestion: false };
}

export function getEndTitle(score, won) {
  const candidates = END_TITLES.filter(
    (entry) => entry.wonRequired === Boolean(won) && score >= entry.minScore
  );
  if (candidates.length === 0) {
    return END_TITLES[0];
  }
  return candidates[candidates.length - 1];
}

export function getSurvivedSeconds(state) {
  return Math.max(0, Math.min(SURVIVAL_SECONDS, Math.round(SURVIVAL_SECONDS - state.survivalRemaining)));
}

export function buildWhatsAppShareUrl(state, currentLocation = null, rng = Math.random) {
  const endRank = getEndTitle(state.score, state.won);
  const template = WHATSAPP_TEMPLATES[Math.floor(rng() * WHATSAPP_TEMPLATES.length)];
  const survived = getSurvivedSeconds(state);
  let message = template
    .replace('{score}', String(state.score))
    .replace('{title}', endRank.title)
    .replace('{survived}', String(survived))
    .replace('{dodged}', String(state.dodgedCount));

  if (
    currentLocation &&
    typeof currentLocation.href === 'string' &&
    (currentLocation.protocol === 'http:' || currentLocation.protocol === 'https:')
  ) {
    const cleanUrl =
      currentLocation.origin && currentLocation.pathname
        ? `${currentLocation.origin}${currentLocation.pathname}`
        : currentLocation.href;
    message += ` Play here: ${cleanUrl}`;
  }

  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}
