// The Keeper's Lantern — bootstrap: walking, clicking, keyboard, winning.
// Mira walks to what you click, then uses it. The story lives in story.js.

import { HOTSPOTS, INTRO_LINE, freshState, interact } from './story.js';
import { Dialogue } from './dialogue.js';
import { Inventory } from './inventory.js';
import { SoundBank } from './audio.js';
import { applyShot } from './shots.js';

const WALK_MS = 1100;

const stage = document.getElementById('stage');
const scene = document.getElementById('scene');
const miraEl = document.getElementById('mira');
const dialogueBar = document.getElementById('dialogue-bar');
const hoverLabel = document.getElementById('hover-label');
const movesLabel = document.getElementById('moves-label');
const winBanner = document.getElementById('win-banner');
const muteBtn = document.getElementById('mute-btn');
const playAgainBtn = document.getElementById('play-again');

const dialogue = new Dialogue(
  dialogueBar,
  document.getElementById('speaker'),
  document.getElementById('dialogue-text'),
);
const sounds = new SoundBank();
const inventory = new Inventory(document.getElementById('inventory-slots'), (selected) => {
  if (selected) dialogue.say([{ speaker: 'Satchel', text: itemBlurb(selected) }]);
});

function itemBlurb(id) {
  const blurbs = {
    matches: 'Matches — three left. A flame, waiting to happen.',
    key: 'Brass Key — green with age. It must open something here.',
    oil: 'Oil Can — still half full, and it smells of cedar.',
  };
  return blurbs[id] || id;
}

const game = {
  state: freshState(),
  dialogue,
  inventory,
  walking: false,
  shotMode: false,
  focusIndex: -1,
  placeMira,
  setLamp,
  setChest,
  updateMoves,
};

/** Move Mira to a scene x (translate of her group). Instant skips the walk. */
function placeMira(x, instant = false) {
  // CSS translate needs units (unlike the SVG attribute's bare numbers).
  if (instant) {
    miraEl.style.transition = 'none';
    miraEl.style.transform = `translate(${x}px, 0px)`;
    void miraEl.getBoundingClientRect();
    miraEl.style.transition = '';
    return;
  }
  miraEl.style.transform = `translate(${x}px, 0px)`;
}

/** The great lamp's glow, beam and flame follow one class on the stage. */
function setLamp(lit) {
  stage.classList.toggle('lamp-lit', lit);
}

/** The sea-chest's lid, lock and inner glow follow one class too. */
function setChest(open) {
  stage.classList.toggle('chest-open', open);
}

function updateMoves() {
  const n = game.state.moves;
  movesLabel.textContent = n === 0 ? '' : `${n} move${n === 1 ? '' : 's'} so far`;
}

function showWinBanner() {
  document.getElementById('win-text').textContent =
    `The ships answer, one by one, across the water. Lit in ${game.state.moves} moves.`;
  winBanner.hidden = false;
}

function resetGame() {
  game.state = freshState();
  game.walking = false;
  inventory.setAll([]);
  setLamp(false);
  stage.classList.remove('chest-open');
  winBanner.hidden = true;
  placeMira(425, true);
  updateMoves();
  dialogue.setInstant(INTRO_LINE);
}

/** Walk Mira to a hotspot, then use it. */
function activateHotspot(hotspot) {
  if (game.walking) return;
  if (dialogue.busy) {
    dialogue.advance();
    return;
  }
  sounds.ensure();
  game.walking = true;
  miraEl.classList.add('walking');
  placeMira(hotspot.walkTo);
  window.setTimeout(() => {
    miraEl.classList.remove('walking');
    game.walking = false;
    const result = interact(game.state, hotspot.id);
    game.state.moves += 1;
    for (const id of result.items) inventory.add(id);
    inventory.setAll(game.state.items);
    if (game.state.chestOpen) stage.classList.add('chest-open');
    if (game.state.lanternLit) setLamp(true);
    sounds.play(result.sound);
    dialogue.say(result.lines);
    updateMoves();
    if (game.state.won && !game.shotMode) {
      window.setTimeout(showWinBanner, 1600);
    }
  }, WALK_MS);
}

/** Clicking the room itself just walks Mira there. */
function walkToPoint(sceneX) {
  if (game.walking || dialogue.busy) return;
  const x = Math.max(30, Math.min(1180, sceneX - 45));
  game.walking = true;
  miraEl.classList.add('walking');
  placeMira(x);
  window.setTimeout(() => {
    miraEl.classList.remove('walking');
    game.walking = false;
  }, WALK_MS);
}

/* ---------- hotspot wiring ---------- */

const hotspotEls = new Map();
for (const hotspot of HOTSPOTS) {
  const el = scene.querySelector(`[data-hotspot="${hotspot.id}"]`);
  el.setAttribute('tabindex', '0');
  el.setAttribute('role', 'button');
  el.setAttribute('aria-label', hotspot.label);
  hotspotEls.set(hotspot.id, el);

  el.addEventListener('mouseenter', () => {
    const stageRect = stage.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    hoverLabel.textContent = `${hotspot.label}  ·  press ${hotspot.key}`;
    hoverLabel.style.left = `${r.left - stageRect.left + r.width / 2}px`;
    hoverLabel.style.top = `${r.top - stageRect.top}px`;
    hoverLabel.hidden = false;
  });
  el.addEventListener('mouseleave', () => {
    hoverLabel.hidden = true;
  });
  el.addEventListener('focus', () => {
    el.classList.add('keyboard-focus');
    const stageRect = stage.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    hoverLabel.textContent = `${hotspot.label}  ·  Enter to use`;
    hoverLabel.style.left = `${r.left - stageRect.left + r.width / 2}px`;
    hoverLabel.style.top = `${r.top - stageRect.top}px`;
    hoverLabel.hidden = false;
  });
  el.addEventListener('blur', () => {
    el.classList.remove('keyboard-focus');
    hoverLabel.hidden = true;
  });
}

scene.addEventListener('click', (event) => {
  const target = event.target.closest('.hotspot');
  if (target) {
    const hotspot = HOTSPOTS.find((h) => h.id === target.dataset.hotspot);
    if (hotspot) activateHotspot(hotspot);
    return;
  }
  const stageRect = stage.getBoundingClientRect();
  walkToPoint(event.clientX - stageRect.left);
});

/* ---------- keyboard ---------- */

document.addEventListener('keydown', (event) => {
  if (event.key === 'Tab') {
    event.preventDefault();
    game.focusIndex = (game.focusIndex + 1) % HOTSPOTS.length;
    hotspotEls.get(HOTSPOTS[game.focusIndex].id).focus();
    return;
  }
  if (event.key === 'Enter' || event.key === ' ') {
    const active = document.activeElement;
    if (active && active.classList.contains('hotspot')) {
      event.preventDefault();
      const hotspot = HOTSPOTS.find((h) => h.id === active.dataset.hotspot);
      if (hotspot) activateHotspot(hotspot);
    }
    return;
  }
  const byKey = HOTSPOTS.find((h) => h.key === event.key);
  if (byKey) {
    activateHotspot(byKey);
    return;
  }
  if (event.key === 'm' || event.key === 'M') {
    toggleMute();
  }
});

/* ---------- mute & replay ---------- */

function toggleMute() {
  sounds.muted = !sounds.muted;
  muteBtn.classList.toggle('muted', sounds.muted);
  muteBtn.textContent = sounds.muted ? '♪̶' : '♪';
}

muteBtn.addEventListener('click', () => {
  sounds.ensure();
  toggleMute();
});
playAgainBtn.addEventListener('click', resetGame);

/* ---------- start ---------- */

placeMira(425, true);
updateMoves();
const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot && applyShot(game, shot)) {
  game.shotMode = true;
} else {
  dialogue.setInstant(INTRO_LINE);
}
