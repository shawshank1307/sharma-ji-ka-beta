import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  TOPICS,
  PERSONALITIES,
  RELATIVES,
  QUESTIONS,
  EXCUSES,
  SHARMA_JI_BOSS,
  END_TITLES,
  WHATSAPP_TEMPLATES,
} from '../src/data/gameData.js';
import {
  renderWeddingCanopySVG,
  renderCrestSVG,
  renderRelativeFaceSVG,
  renderBuffetStallSVG,
} from '../src/art/weddingArt.js';
import {
  COOLDOWN_TURNS,
  BOSS_STREAK_TARGET,
  SURVIVAL_SECONDS,
  getQuestionDuration,
  generateExcuseOptions,
  startNewRun,
  drawNextEncounter,
  enterBossRound,
  submitExcuseChoice,
  handleQuestionTimeout,
  triggerFakePhoneCall,
  advanceClock,
  getEndTitle,
  buildWhatsAppShareUrl,
} from '../src/engine/gameLogic.js';

function createSeededRng(seed = 42) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0x100000000;
  };
}

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log(`PASS: ${name}`);
}

test('Dataset completeness: >=15 relatives (18), 5 personalities, >=30 questions (36) across 6 topics, >=40 excuses (45)', () => {
  const personalityKeys = Object.keys(PERSONALITIES);
  assert.deepEqual(
    personalityKeys.sort(),
    ['feeder', 'gossip', 'sanskari', 'tech', 'upsc']
  );

  assert.ok(RELATIVES.length >= 15, `Expected >= 15 relatives, got ${RELATIVES.length}`);
  assert.equal(RELATIVES.length, 18);
  const relIds = new Set(RELATIVES.map((r) => r.id));
  assert.equal(relIds.size, RELATIVES.length);
  for (const rel of RELATIVES) {
    assert.ok(PERSONALITIES[rel.personality], `Invalid personality on ${rel.id}`);
    assert.ok(rel.name && rel.relation, `Missing metadata on ${rel.id}`);
  }

  assert.ok(QUESTIONS.length >= 30, `Expected >= 30 questions, got ${QUESTIONS.length}`);
  assert.equal(new Set(QUESTIONS.map((q) => q.id)).size, QUESTIONS.length);
  const coveredTopics = new Set(QUESTIONS.map((q) => q.topic));
  for (const t of TOPICS) {
    assert.ok(coveredTopics.has(t), `Topic ${t} missing from QUESTIONS`);
  }

  assert.ok(EXCUSES.length >= 40, `Expected >= 40 excuses, got ${EXCUSES.length}`);
  assert.equal(new Set(EXCUSES.map((e) => e.id)).size, EXCUSES.length);
  for (const ex of EXCUSES) {
    assert.ok(PERSONALITIES[ex.bestFor], `Invalid bestFor on ${ex.id}`);
    assert.ok(Array.isArray(ex.topics) && ex.topics.length > 0, `Missing topics on ${ex.id}`);
    assert.ok(ex.text && ex.successReaction && ex.wrongReaction && ex.reuseCaughtLine);
  }

  assert.equal(SHARMA_JI_BOSS.questions.length, 6);
  for (const bq of SHARMA_JI_BOSS.questions) {
    assert.ok(/bet(e|a)/i.test(bq.text), `Boss question ${bq.id} should compare with Sharma Ji's son`);
  }
  assert.equal(END_TITLES.length, 6);
  assert.equal(WHATSAPP_TEMPLATES.length, 3);
});

test('Zero cooldown deadlocks across all personalities, topics, and worst-case 3-cooldown sets', () => {
  const rng = createSeededRng(101);
  for (const pKey of Object.keys(PERSONALITIES)) {
    const pExcuses = EXCUSES.filter((e) => e.bestFor === pKey);
    assert.ok(pExcuses.length >= COOLDOWN_TURNS + 1, `${pKey} needs >3 excuses`);
    const worstCooldown = pExcuses.slice(0, COOLDOWN_TURNS).map((e) => e.id);

    for (const topic of TOPICS) {
      const options = generateExcuseOptions(pKey, topic, worstCooldown, rng);
      assert.equal(options.length, 3);
      const uniqueIds = new Set(options.map((o) => o.id));
      assert.equal(uniqueIds.size, 3);
      const freshWinners = options.filter((o) => o.bestFor === pKey && !o.onCooldown);
      assert.ok(freshWinners.length >= 1, `Deadlock for ${pKey} on ${topic}`);
    }
  }
});

test('Per-question timer tightens by elapsed survival time and boss mode', () => {
  assert.equal(getQuestionDuration(0), 6.5);
  assert.equal(getQuestionDuration(19.9), 6.5);
  assert.equal(getQuestionDuration(20), 5.2);
  assert.equal(getQuestionDuration(39.9), 5.2);
  assert.equal(getQuestionDuration(40), 4.0);
  assert.equal(getQuestionDuration(60, true), 4.5);
});

test('No back-to-back identical relatives across 45 turns', () => {
  const rng = createSeededRng(777);
  let state = startNewRun(rng);
  let prevId = state.currentRelative.id;

  for (let i = 0; i < 45; i += 1) {
    state = drawNextEncounter(state, rng);
    assert.notEqual(
      state.currentRelative.id,
      prevId,
      `Back-to-back repeat of ${prevId} at turn ${i}`
    );
    prevId = state.currentRelative.id;
  }
});

test('Cooldown tracks last 3 turns, punishes reuse (-25 Izzat, resets combo), and expires after 3 turns', () => {
  const rng = createSeededRng(2026);
  let state = startNewRun(rng);

  // Pick winning excuse on turn 1
  const winIdx1 = state.currentOptions.findIndex(
    (o) => o.bestFor === state.currentRelative.personality && !o.onCooldown
  );
  const firstUsedExcuse = state.currentOptions[winIdx1];
  const res1 = submitExcuseChoice(state, winIdx1);
  assert.equal(res1.outcome, 'fooled');
  assert.equal(res1.state.combo, 1);
  assert.ok(res1.state.recentExcuseIds.includes(firstUsedExcuse.id));

  // Simulate choosing that exact excuse again while still in cooldown
  const riggedState = {
    ...res1.state,
    turnLocked: false,
    currentOptions: [
      { ...firstUsedExcuse, onCooldown: true },
      res1.state.currentOptions[1] || EXCUSES[1],
      res1.state.currentOptions[2] || EXCUSES[2],
    ],
  };
  const repeatRes = submitExcuseChoice(riggedState, 0);
  assert.equal(repeatRes.outcome, 'caught_repeat');
  assert.equal(repeatRes.izzatDelta, -25);
  assert.equal(repeatRes.state.izzat, 75);
  assert.equal(repeatRes.state.combo, 0);
  assert.equal(repeatRes.reactionLine, firstUsedExcuse.reuseCaughtLine);

  // Push 3 distinct other excuses so the original one rolls off cooldown
  let s = res1.state;
  const otherExcuses = EXCUSES.filter((e) => e.id !== firstUsedExcuse.id).slice(0, 3);
  for (const ex of otherExcuses) {
    s = drawNextEncounter(s, rng);
    s = {
      ...s,
      currentOptions: [ex, s.currentOptions[1], s.currentOptions[2]],
    };
    s = submitExcuseChoice(s, 0).state;
  }
  assert.equal(s.recentExcuseIds.length, COOLDOWN_TURNS);
  assert.ok(!s.recentExcuseIds.includes(firstUsedExcuse.id));
});

test('Fake Phone Call grants +120 pts, keeps combo, leaves cooldown untouched, and advances boss streak', () => {
  const rng = createSeededRng(12);
  let state = startNewRun(rng);
  state = { ...state, combo: 4, recentExcuseIds: ['ex_gossip_1'] };

  const normalCall = triggerFakePhoneCall(state);
  assert.equal(normalCall.used, true);
  assert.equal(normalCall.state.fakeCallsLeft, 0);
  assert.equal(normalCall.state.score, 120);
  assert.equal(normalCall.state.combo, 4);
  assert.deepEqual(normalCall.state.recentExcuseIds, ['ex_gossip_1']);

  const secondCall = triggerFakePhoneCall(normalCall.state);
  assert.equal(secondCall.used, false);

  let bossState = enterBossRound(
    { ...state, fakeCallsLeft: 1, bossStreak: 0 },
    rng
  );
  bossState = { ...bossState, bossStreak: 2 };
  const bossWinCall = triggerFakePhoneCall(bossState);
  assert.equal(bossWinCall.used, true);
  assert.equal(bossWinCall.state.bossStreak, BOSS_STREAK_TARGET);
  assert.equal(bossWinCall.state.phase, 'ended');
  assert.equal(bossWinCall.state.won, true);
});

test('Boss Round 3-streak win, miss reset (-25 Izzat), timeout reset, and boss loss flow', () => {
  const rng = createSeededRng(55);
  let state = startNewRun(rng);

  // Survival hits 0 -> triggerBossIntro
  state = { ...state, survivalRemaining: 0.05, questionRemainingSec: 5 };
  const clockStep = advanceClock(state, 0.1);
  assert.equal(clockStep.triggerBossIntro, true);
  assert.equal(clockStep.state.survivalRemaining, 0);

  // Enter Boss Round
  let boss = enterBossRound(clockStep.state, rng);
  assert.equal(boss.phase, 'boss');
  assert.equal(boss.bossStreak, 0);
  assert.equal(boss.currentRelative.id, 'sharma_ji');

  // 2 correct answers in a row
  for (let i = 0; i < 2; i += 1) {
    const winIdx = boss.currentOptions.findIndex(
      (o) => o.bestFor === boss.currentQuestion.personality && !o.onCooldown
    );
    assert.ok(winIdx >= 0);
    boss = submitExcuseChoice(boss, winIdx).state;
    assert.equal(boss.bossStreak, i + 1);
    boss = drawNextEncounter(boss, rng);
  }

  // Wrong answer resets bossStreak to 0 and subtracts 25 Izzat
  const wrongIdx = boss.currentOptions.findIndex(
    (o) => o.bestFor !== boss.currentQuestion.personality && !o.onCooldown
  );
  assert.ok(wrongIdx >= 0);
  const missRes = submitExcuseChoice(boss, wrongIdx);
  assert.equal(missRes.outcome, 'wrong');
  assert.equal(missRes.izzatDelta, -25);
  assert.equal(missRes.state.izzat, 75);
  assert.equal(missRes.state.bossStreak, 0);

  // Timeout also resets streak and subtracts 25 Izzat
  boss = drawNextEncounter({ ...missRes.state, bossStreak: 2 }, rng);
  const timeoutRes = handleQuestionTimeout(boss);
  assert.equal(timeoutRes.state.bossStreak, 0);
  assert.equal(timeoutRes.state.izzat, 50);

  // Win with 3 correct answers in a row
  boss = drawNextEncounter(timeoutRes.state, rng);
  for (let i = 0; i < BOSS_STREAK_TARGET; i += 1) {
    const winIdx = boss.currentOptions.findIndex(
      (o) => o.bestFor === boss.currentQuestion.personality && !o.onCooldown
    );
    boss = submitExcuseChoice(boss, winIdx).state;
    if (i < BOSS_STREAK_TARGET - 1) {
      boss = drawNextEncounter(boss, rng);
    }
  }
  assert.equal(boss.phase, 'ended');
  assert.equal(boss.won, true);

  // Loss in Boss Round sets caughtBy Sharma Ji
  let doomBoss = enterBossRound({ ...startNewRun(rng), izzat: 20 }, rng);
  const doomTimeout = handleQuestionTimeout(doomBoss);
  assert.equal(doomTimeout.state.izzat, 0);
  assert.equal(doomTimeout.state.phase, 'ended');
  assert.equal(doomTimeout.state.won, false);
  assert.equal(doomTimeout.state.caughtBy.relative.id, 'sharma_ji');
  assert.equal(doomTimeout.state.caughtBy.isBoss, true);
});

test('SVG renderers output valid unique markup for all 18 relatives + boss + canopy + crest + buffet', () => {
  assert.ok(renderWeddingCanopySVG().includes('<svg'));
  assert.ok(renderCrestSVG().includes('<svg'));
  assert.ok(renderBuffetStallSVG().includes('CHAAT OPEN!'));

  const faceFingerprints = new Set();
  for (const rel of RELATIVES) {
    for (const mood of ['asking', 'fooled', 'caught']) {
      const svg = renderRelativeFaceSVG(rel.id, mood, false);
      assert.ok(svg.includes('<svg') && svg.includes(`(${mood})`), `Bad SVG for ${rel.id} ${mood}`);
      if (mood === 'asking') {
        faceFingerprints.add(svg.replace(`portraitClip-${rel.id}-asking`, 'clip').replace(rel.id.replace(/_/g, ' '), 'name'));
      }
    }
  }
  assert.equal(faceFingerprints.size, RELATIVES.length, 'Each relative should have a distinct SVG look');
  const bossSvg = renderRelativeFaceSVG('sharma_ji', 'caught', true);
  assert.ok(bossSvg.includes('<svg') && bossSvg.includes('sharma ji portrait (caught)'));
});

test('End titles and WhatsApp share URL sanitize non-http(s) locations', () => {
  assert.equal(getEndTitle(200, false).id, 'title_disappointment');
  assert.equal(getEndTitle(1500, true).id, 'title_rishta');
  assert.equal(getEndTitle(2300, true).id, 'title_slayer');

  const sampleState = {
    score: 1550,
    won: true,
    survivalRemaining: 0,
    dodgedCount: 14,
  };
  const fileUrl = buildWhatsAppShareUrl(
    sampleState,
    { protocol: 'file:', href: 'file:///Users/shashank/Game/index.html' },
    () => 0
  );
  assert.ok(fileUrl.startsWith('https://wa.me/?text='));
  assert.ok(!decodeURIComponent(fileUrl).includes('file://'));

  const httpsUrl = buildWhatsAppShareUrl(
    sampleState,
    { protocol: 'https:', href: 'https://soulcraft.studio/sharma-ji' },
    () => 0
  );
  assert.ok(decodeURIComponent(httpsUrl).includes('https://soulcraft.studio/sharma-ji'));
  assert.ok(decodeURIComponent(httpsUrl).includes(`${SURVIVAL_SECONDS}s`));
});

test('DOM IDs in main.js match index.html and CSS defines all personality badges & reduced motion', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const css = fs.readFileSync(path.join(root, 'src/styles.css'), 'utf8');
  const mainJs = fs.readFileSync(path.join(root, 'src/main.js'), 'utf8');

  const idMatches = [...mainJs.matchAll(/getElementById\(['"]([^'"]+)['"]\)/g)];
  assert.ok(idMatches.length >= 25, 'Expected DOM ID queries in main.js');
  for (const [, id] of idMatches) {
    assert.ok(html.includes(`id="${id}"`), `Missing id="${id}" in index.html`);
  }

  for (const badge of ['badge-gossip', 'badge-upsc', 'badge-feeder', 'badge-tech', 'badge-sanskari', 'badge-boss']) {
    assert.ok(css.includes(`.${badge}`), `Missing .${badge} in src/styles.css`);
  }
  assert.ok(css.includes('prefers-reduced-motion: reduce'), 'Missing reduced-motion media query');
  assert.ok(css.includes('min-height: 60px'), 'Missing start button min-height: 60px');
  assert.ok(css.includes('min-height: 56px'), 'Missing excuse button min-height: 56px');
  assert.ok(css.includes('min-height: 52px'), 'Missing fake call button min-height: 52px');
});

console.log(`\nAll ${passed} tests passed!`);
