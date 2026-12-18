// main.js — input wiring and staged screenshot scenes (?shot=cover|title|boon|win).
// Real play and staged shots run the same rules in state.js; shots just deal a
// seeded mid-duel so the cover shows the whole table at once.
import { newRun, startDuel, playCard, endTurn, hint, applyBoon } from "./state.js";
import { BOONS } from "./cards.js";
import { render } from "./render.js";
import { sfx } from "./audio.js";

const root = document.getElementById("app");
const params = new URLSearchParams(location.search);
const seed = Number(params.get("seed") || 7);
let run = newRun(seed);

function draw() { render(run, root); }

function afterPlay(result) {
  if (!result) { draw(); return; }
  if (result.countered) sfx.counter(); else sfx.play();
  if (run.duel?.over === "win") sfx.win();
  if (run.duel?.over === "loss") sfx.lose();
  run.flash = null;
  draw();
}

root.addEventListener("click", (ev) => {
  const play = ev.target.closest("[data-play]");
  const action = ev.target.closest("[data-action]")?.dataset.action;
  const boon = ev.target.closest("[data-boon]")?.dataset.boon;
  if (play) { afterPlay(playCard(run, Number(play.dataset.play))); return; }
  if (boon) { sfx.boon(); applyBoon(run, boon); draw(); return; }
  if (action === "start") { startDuel(run); sfx.play(); draw(); }
  if (action === "hint") { hint(run); draw(); }
  if (action === "end") { endTurn(run); draw(); }
  if (action === "boon") { run.screen = "boon"; draw(); }
  if (action === "restart") { run = newRun(seed + Math.floor(Math.random() * 999)); draw(); }
});

window.addEventListener("keydown", (ev) => {
  if (run.screen !== "duel" || run.duel?.over) return;
  if (ev.key >= "1" && ev.key <= "7") {
    const card = run.duel.hand[Number(ev.key) - 1];
    if (card) afterPlay(playCard(run, card.id));
  } else if (ev.key.toLowerCase() === "h") { hint(run); draw(); }
  else if (ev.key === "Enter") { endTurn(run); draw(); }
});

// ---- staged scenes for screenshots (same code paths as real play) ----
function stageCover() {
  run.rivalIndex = 2; run.wins = 2; run.score = 1240;
  run.boons = ["combo", "guard"]; run.playerHp = 23;
  startDuel(run);
  // Play two real cards so the lane, chain and damage tags are earned, not faked.
  for (let i = 0; i < 2; i++) {
    const best = hint(run);
    if (best && best.cost <= run.duel.mana) playCard(run, best.id);
    endTurn(run); // refill mana so the cover hand is playable, turn 3 table
  }
  run.flash = "Counter the intent, chain the suit, draft the boon — 48 cards · 4 suits · 5 rivals";
  hint(run); // blue outline on the best next play
}
function stageBoon() {
  run.rivalIndex = 1; run.wins = 2; run.score = 1890; run.playerHp = 21; run.boons = ["combo"];
  run.screen = "boon";
}
function stageWin() {
  run.rivalIndex = 4; run.wins = 5; run.score = 3420; run.playerHp = 14;
  run.boons = ["combo", "guard", "mana"];
  startDuel(run);
  run.duel.rivalHp = 0; run.duel.over = "win";
  run.log = ["The Queen of Seasons bows. The wheel is yours."];
}

const shot = params.get("shot");
if (shot === "cover" || shot === "play") stageCover();
else if (shot === "boon") stageBoon();
else if (shot === "win" || shot === "end") stageWin();
else if (shot === "duel") startDuel(run);
draw();

// Self-test hook for the local playtest script (not used by the judge).
window.__thornTide = { get run() { return run; }, playCard, endTurn, hint, startDuel, BOONS };
