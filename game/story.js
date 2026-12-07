// The Keeper's Lantern — story data and puzzle logic.
// One scene, one puzzle chain: matches -> key -> oil -> light.
// The cat and the window remember what Mira has done.

export const ITEMS = {
  matches: { id: 'matches', name: 'Matches', blurb: 'Three matches. Make them count.' },
  key: { id: 'key', name: 'Brass Key', blurb: 'Green with age. It must open something here.' },
  oil: { id: 'oil', name: 'Oil Can', blurb: 'Still half full, and it smells of cedar.' },
};

export const HOTSPOTS = [
  { id: 'table', label: 'Wooden table', walkTo: 245, key: '1' },
  { id: 'coat', label: 'Old coat', walkTo: 60, key: '2' },
  { id: 'chest', label: 'Locked sea-chest', walkTo: 965, key: '3' },
  { id: 'lamp', label: 'The great lamp', walkTo: 560, key: '4' },
  { id: 'cat', label: 'Sable the cat', walkTo: 940, key: '5' },
  { id: 'window', label: 'The middle window', walkTo: 540, key: '6' },
];

export const INTRO_LINE = {
  speaker: 'Mira',
  text: 'My first night as keeper. The lamp is dark, the sea is waiting — and somewhere in this room is everything I need.',
};

export const WIN_LINE = {
  speaker: 'Mira',
  text: 'The light is lit. The ships are safe tonight.',
};

/** Fresh game state. */
export function freshState() {
  return {
    items: [],
    matchesTaken: false,
    keyTaken: false,
    oilTaken: false,
    chestOpen: false,
    lanternOiled: false,
    lanternLit: false,
    won: false,
    moves: 0,
    catTalks: 0,
  };
}

/**
 * What happens when Mira reaches a hotspot.
 * Returns { lines, items, sound } — lines to show in order, items gained,
 * and the sound to play. Pure: it mutates only the state passed in.
 */
export function interact(state, hotspotId) {
  const has = (id) => state.items.includes(id);
  switch (hotspotId) {
    case 'table': {
      if (!state.matchesTaken) {
        state.matchesTaken = true;
        return {
          lines: [{ speaker: 'Mira', text: 'A matchbox — three matches left. Make them count.' }],
          items: ['matches'],
          sound: 'pickup',
        };
      }
      return {
        lines: [{ speaker: 'Mira', text: 'Just the table now. The matches are safe in my satchel.' }],
        items: [],
        sound: 'click',
      };
    }
    case 'coat': {
      if (!state.keyTaken) {
        state.keyTaken = true;
        return {
          lines: [{ speaker: 'Mira', text: 'Something jingles in the pocket — a brass key, green with age. It must open something here.' }],
          items: ['key'],
          sound: 'pickup',
        };
      }
      return {
        lines: [{ speaker: 'Mira', text: 'The coat smells of salt and rain. It has kept warmer keepers than me.' }],
        items: [],
        sound: 'click',
      };
    }
    case 'chest': {
      if (state.chestOpen) {
        return {
          lines: [{ speaker: 'Mira', text: 'The chest stands open. Inside, only the smell of cedar and old rope.' }],
          items: [],
          sound: 'click',
        };
      }
      if (has('key')) {
        state.chestOpen = true;
        state.oilTaken = true;
        return {
          lines: [{ speaker: 'Mira', text: 'The key turns! Inside: an oil can, still half full — and a note: “For the one who keeps the light.”' }],
          items: ['oil'],
          sound: 'unlock',
        };
      }
      return {
        lines: [{ speaker: 'Mira', text: 'Locked tight. The key must be somewhere in this room.' }],
        items: [],
        sound: 'click',
      };
    }
    case 'lamp': {
      if (state.lanternLit) {
        return {
          lines: [{ speaker: 'Mira', text: 'The lamp burns steady. Its light reaches further than I can see.' }],
          items: [],
          sound: 'click',
        };
      }
      if (!state.lanternOiled) {
        if (has('oil')) {
          state.lanternOiled = true;
          state.items = state.items.filter((id) => id !== 'oil');
          return {
            lines: [{ speaker: 'Mira', text: 'You fill the lamp with oil. Now it needs a flame.' }],
            items: [],
            sound: 'pour',
          };
        }
        return {
          lines: [{ speaker: 'Mira', text: 'The lamp is dark and dry. It needs oil before any flame will catch.' }],
          items: [],
          sound: 'click',
        };
      }
      if (has('matches')) {
        state.lanternLit = true;
        state.won = true;
        return {
          lines: [WIN_LINE],
          items: [],
          sound: 'light',
        };
      }
      return {
        lines: [{ speaker: 'Mira', text: 'The lamp is oiled and waiting. I need a flame.' }],
        items: [],
        sound: 'click',
      };
    }
    case 'cat': {
      state.catTalks += 1;
      if (state.lanternLit) {
        return {
          lines: [{ speaker: 'Sable', text: 'Sable purrs against my leg. The light is back — she approves.' }],
          items: [],
          sound: 'meow',
        };
      }
      if (state.catTalks === 1) {
        return {
          lines: [{ speaker: 'Sable', text: 'Sable twitches an ear. She has seen keepers come and go, and she is not impressed by me yet.' }],
          items: [],
          sound: 'meow',
        };
      }
      if (has('key')) {
        return {
          lines: [{ speaker: 'Sable', text: 'Sable watches the key in my hand and yawns. Cats know everything and tell you nothing.' }],
          items: [],
          sound: 'meow',
        };
      }
      return {
        lines: [{ speaker: 'Sable', text: 'Sable blinks slowly. In cat, that means: carry on.' }],
        items: [],
        sound: 'meow',
      };
    }
    case 'window': {
      if (state.lanternLit) {
        return {
          lines: [{ speaker: 'Mira', text: 'The ships’ lights answer mine, one by one, across the water.' }],
          items: [],
          sound: 'click',
        };
      }
      return {
        lines: [{ speaker: 'Mira', text: 'Beyond the glass the sea is black, and the ships wait for a light that isn’t there yet.' }],
        items: [],
        sound: 'click',
      };
    }
    default:
      return { lines: [], items: [], sound: 'click' };
  }
}
