// state.js — one duel's state and the rules that move it. No DOM here.
import { buildDeck, WEATHERS, RIVALS, counters } from "./cards.js";

export function shuffled(deck, rng) {
  const d = [...deck];
  for (let i = d.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [d[i], d[j]] = [d[j], d[i]];
  }
  return d;
}
export function seeded(seed) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

export function newRun(seed = 7) {
  const rng = seeded(seed);
  return {
    screen: "title", seed, rng, rivalIndex: 0, score: 0, wins: 0,
    playerHp: 30, playerMax: 30, boons: [], log: [], lastPlay: null,
    hintId: null, flash: null, duel: null,
  };
}

export function startDuel(run) {
  const rival = RIVALS[run.rivalIndex];
  const deck = shuffled(buildDeck(), run.rng);
  const pool = buildDeck();
  const suitCards = pool.filter((c) => c.suit === rival.suit);
  const rivalDeck = shuffled([...suitCards, ...suitCards.slice(0, 6), ...pool.filter((c) => c.suit === "star").slice(0, 3)], run.rng);
  run.duel = {
    rival, rivalHp: rival.hp, rivalMax: rival.hp, turn: 1,
    mana: 4, maxMana: 4, deck, hand: deck.splice(0, 5),
    rivalDeck, rivalHand: rivalDeck.splice(0, 4),
    lane: [], chain: 0, lastSuit: null,
    weather: WEATHERS[Math.floor(run.rng() * WEATHERS.length)],
    intent: null, over: null,
  };
  pickIntent(run);
  run.screen = "duel";
  run.log = [`${rival.name} steps to the table. Weather: ${run.duel.weather.name}.`];
  return run.duel;
}

export function pickIntent(run) {
  const d = run.duel;
  // The rival reads you: it prefers the suit that counters your strongest card,
  // and its intent is shown face-up so you can counter it back.
  const best = [...d.hand].sort((a, b) => b.power - a.power)[0];
  const sorted = [...d.rivalHand].sort((a, b) => {
    const score = (c) => c.power + (best && counters(c.suit, best.suit) ? 4 : 0);
    return score(b) - score(a);
  });
  d.intent = sorted[0] || null;
  return d.intent;
}

export function cardDamage(run, card) {
  const d = run.duel;
  let dmg = card.power;
  const notes = [];
  if (d.intent && counters(card.suit, d.intent.suit)) { dmg += 3; notes.push("COUNTER +3"); }
  if (d.lastSuit === card.suit) { const c = 2 + d.chain + (run.boons.includes("combo") ? 2 : 0); dmg += c; notes.push(`COMBO +${c}`); }
  if (d.weather.suit === card.suit) { dmg += card.suit === "star" ? 3 : 2; notes.push("WEATHER +2"); }
  if (run.boons.includes("power")) { dmg += 1; notes.push("EMBER CORE +1"); }
  if (card.royal) notes.push("ROYAL");
  return { dmg, notes };
}

export function playCard(run, cardId) {
  const d = run.duel;
  if (!d || d.over) return null;
  const idx = d.hand.findIndex((c) => c.id === cardId);
  if (idx < 0) return null;
  const card = d.hand[idx];
  if (card.cost > d.mana) { run.flash = `Need ${card.cost} mana — you have ${d.mana}. End turn (Enter) to refill.`; return null; }
  d.hand.splice(idx, 1);
  d.mana -= card.cost;
  const { dmg, notes } = cardDamage(run, card);
  const countered = d.intent && counters(card.suit, d.intent.suit);
  d.chain = d.lastSuit === card.suit ? d.chain + 1 : 0;
  d.lastSuit = card.suit;
  d.rivalHp = Math.max(0, d.rivalHp - dmg);
  d.lane.push({ card, dmg, notes, side: "you" });
  run.score += dmg * 10 + (countered ? 50 : 0);
  run.lastPlay = { card, dmg, notes, countered };
  run.hintId = null;
  run.log.unshift(`You play ${card.name} — ${dmg} damage ${notes.join(" · ")}`);
  if (d.rivalHp <= 0) { d.over = "win"; run.wins++; run.score += 500; return run.lastPlay; }
  // Rival answers with its shown intent; a counter halves the blow.
  if (d.intent) {
    let back = Math.max(1, Math.round(d.intent.power * (countered ? 0.25 : 0.55)));
    if (run.boons.includes("guard")) back = Math.max(0, back - 2);
    if (/Guard|Shell|Aegis/.test(card.text)) back = Math.max(0, back - 2);
    run.playerHp = Math.max(0, run.playerHp - back);
    d.lane.push({ card: d.intent, dmg: back, notes: [countered ? "COUNTERED!" : "STRIKES"], side: "rival" });
    run.log.unshift(`${d.rival.name} answers with ${d.intent.name} — ${back} damage to you.`);
    d.rivalHand = d.rivalHand.filter((c) => c.id !== d.intent.id);
    if (d.rivalDeck.length) d.rivalHand.push(d.rivalDeck.pop());
    if (run.playerHp <= 0) { d.over = "loss"; return run.lastPlay; }
  }
  if (d.deck.length && d.hand.length < 6) d.hand.push(d.deck.pop());
  pickIntent(run);
  return run.lastPlay;
}

export function endTurn(run) {
  const d = run.duel;
  if (!d || d.over) return;
  d.turn++;
  d.maxMana = Math.min(9, d.maxMana + 1);
  d.mana = d.maxMana + (run.boons.includes("mana") ? 1 : 0);
  const draws = 1 + (run.boons.includes("draw") ? 1 : 0);
  for (let i = 0; i < draws && d.deck.length && d.hand.length < 6; i++) d.hand.push(d.deck.pop());
  d.weather = WEATHERS[Math.floor(run.rng() * WEATHERS.length)];
  run.log.unshift(`Turn ${d.turn} — weather turns: ${d.weather.name}. Mana refilled to ${d.mana}.`);
  pickIntent(run);
}

export function hint(run) {
  const d = run.duel;
  if (!d) return null;
  const playable = d.hand.filter((c) => c.cost <= d.mana);
  const pool = playable.length ? playable : d.hand;
  const best = [...pool].sort((a, b) => cardDamage(run, b).dmg - cardDamage(run, a).dmg)[0];
  run.hintId = best ? best.id : null;
  if (best) run.flash = `Hint: ${best.name} hits for ${cardDamage(run, best).dmg} (${cardDamage(run, best).notes.join(" · ") || "raw power"}).`;
  return best;
}

export function applyBoon(run, boonId) {
  run.boons.push(boonId);
  if (boonId === "heart") { run.playerMax += 8; run.playerHp = Math.min(run.playerMax, run.playerHp + 8); }
  run.rivalIndex++;
  if (run.rivalIndex >= RIVALS.length) { run.screen = "win"; return; }
  startDuel(run);
}
