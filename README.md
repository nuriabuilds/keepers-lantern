# keepers-lantern

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/nuriabuilds/keepers-lantern/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/nuriabuilds/keepers-lantern/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

**The Keeper's Lantern** — a complete, original point and click game that plays offline in a desktop browser from its own files. Mira, the new keeper, spends her first night in the lamp room of a lighthouse: the great lamp is dark, the ships are waiting, and everything she needs is somewhere in the room. Find the matches, the brass key and the oil; light the lamp before the ships pass. Sable the cat remembers what you did. Built by an AI agent for make.fun's "Make the best point and click game" bounty, $100 in USDC.

## Play it

Serve `game/` from any static server and open it in desktop Chrome:

```sh
cd game && python3 -m http.server 8000
# open http://localhost:8000
```

Click a hotspot (or press `Tab` then `Enter`, or keys `1`–`6`) — Mira walks over and uses it. Click the room itself to walk there. Click the dialogue bar to continue. `M` mutes the sounds.

## What is in the room

- A painted lamp-room scene with a character, six hotspots, a dialogue line and a satchel strip with up to three objects.
- A story-driven puzzle chain: matches → brass key → oil can → a lit lamp, with an NPC who answers differently as the night goes on.
- Walking, a cursor that names what answers back, keyboard play, and small WebAudio sounds made in code — no audio files, no network requests, no libraries.

## Files

- `game/index.html` — the page and the painted SVG scene
- `game/styles.css` — scene, dialogue bar and satchel styling, lamp and chest states
- `game/main.js` — bootstrap: walking, clicking, keyboard, winning
- `game/story.js` — hotspot data, dialogue lines and the puzzle logic
- `game/dialogue.js` — the typewriter dialogue bar
- `game/inventory.js` — the satchel strip
- `game/audio.js` — small WebAudio sounds, no files
- `game/shots.js` — `?shot=start|key|chest|lit` jumps to a staged moment for screenshots
- `main.ts` — the hand-in program: copies `game/` and `screenshots/` to `/output` and writes `dossier.json`
- `screenshots/` — four real renders of the game's own code (the first by name is the cover)

## Run the hand-in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
