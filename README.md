# THORN & TIDE — a card duel of the turning seasons

![cover](screenshots/1-cover.jpg)

**Counter the season wheel: strike with the suit that beats your rival's,
chain pairs into combos, and draft a boon after every rival you fell.**

48 cards · 4 suits · 5 rivals · 12 combos · 6 boons · turning weather

- **▲ EMBER burns ● THORN · ● THORN strangles ▼ TIDE · ▼ TIDE drowns ▲ EMBER · ◆ STAR counters all**
- The rival's intent is face-up: counter it to deal +3 and halve the answer.
- Chain the same suit back-to-back for growing combo damage; weather boosts
  one suit each turn, so the best card changes as the seasons turn.
- Fell a rival, draft one of three boons (mana, draw, guard, power…), climb
  the ladder from Pip the Spark to the Queen of Seasons.
- Hint search (H) reads the table and marks your strongest play.

## Play

Open `game/index.html` in a desktop browser — fully offline, no network.
Click a card (or keys 1–7) to play it, H for a hint, Enter to end the turn.

## Structure

- `game/src/cards.js` — the 48-card deck, suits, weather, rivals, boons
- `game/src/state.js` — duel rules: counter, combo, weather, rival AI, hint
- `game/src/render.js` — title, duel table, boon draft, win/loss screens
- `game/src/art.js` — every card face drawn as inline SVG
- `game/src/audio.js` — WebAudio synth: snap, counter chime, win flourish
- `game/src/main.js` — input wiring and staged screenshot scenes
- `main.ts` — hands `game/` + `screenshots/` to the grader with a dossier

MIT licensed. Original idea, names and art.

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/Dungkrawww/best-card-game-20261218-0000/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/Dungkrawww/best-card-game-20261218-0000/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

Built for the [make.fun bounty](https://make.fun/bounty/best-card-game-20261218-0000).
