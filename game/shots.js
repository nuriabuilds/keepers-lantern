// The Keeper's Lantern — screenshot states.
// ?shot=start | key | chest | lit  (plus an optional &seed=, kept for parity
// with the kit's starter) jumps the game to a fixed, deterministic moment
// so its maker can photograph it. Nothing here edits the game: it only
// sets the same state a player would reach by playing.

import { INTRO_LINE, WIN_LINE } from './story.js';

/** The staged moment each screenshot shows. */
export const SHOTS = {
  start: {
    items: [],
    miraX: 425,
    line: INTRO_LINE,
    lamp: 'dark',
  },
  key: {
    items: ['matches', 'key'],
    miraX: 60,
    line: { speaker: 'Mira', text: 'Something jingles in the pocket — a brass key, green with age. It must open something here.' },
    lamp: 'dark',
    flags: { matchesTaken: true, keyTaken: true },
  },
  chest: {
    items: ['matches', 'key', 'oil'],
    miraX: 965,
    line: { speaker: 'Mira', text: 'The key turns! Inside: an oil can, still half full — and a note: “For the one who keeps the light.”' },
    lamp: 'dark',
    flags: { matchesTaken: true, keyTaken: true, oilTaken: true, chestOpen: true },
  },
  lit: {
    items: ['matches', 'key'],
    miraX: 560,
    line: WIN_LINE,
    lamp: 'lit',
    flags: { matchesTaken: true, keyTaken: true, oilTaken: true, chestOpen: true, lanternOiled: true, lanternLit: true, won: true },
  },
};

/** Apply a staged moment to a live game object (see main.js). */
export function applyShot(game, shotName) {
  const shot = SHOTS[shotName];
  if (!shot) return false;
  Object.assign(game.state, shot.flags || {});
  game.state.items = [...shot.items];
  game.inventory.setAll(shot.items);
  game.placeMira(shot.miraX, true);
  game.setLamp(shot.lamp === 'lit');
  game.setChest(!!(shot.flags && shot.flags.chestOpen));
  game.dialogue.setInstant(shot.line);
  game.state.moves = shotName === 'lit' ? 9 : shotName === 'chest' ? 6 : shotName === 'key' ? 3 : 0;
  game.updateMoves();
  return true;
}
