// render.js — draws every screen: title, duel table, boon draft, win, loss.
// The cover is the duel table itself: both hands, the lane, life, mana, weather,
// the rival's face-up intent and the combo chain, all in one screen.
import { SUITS, RIVALS, BOONS, counters } from "./cards.js";
import { cardDamage } from "./state.js";
import { cardArt, wheelSvg } from "./art.js";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const bar = (v, max, cls) => `<div class="bar ${cls}"><i style="width:${Math.max(0, Math.min(100, (v / max) * 100))}%"></i></div>`;

export function cardHtml(run, card, opts = {}) {
  const s = SUITS[card.suit];
  const d = run.duel;
  const dmg = d && opts.hand ? cardDamage(run, card) : null;
  const afford = !d || card.cost <= d.mana;
  const isCounter = d && d.intent && counters(card.suit, d.intent.suit);
  const cls = ["card", `suit-${card.suit}`, opts.small ? "small" : "", opts.intent ? "intent" : "",
    run.hintId === card.id ? "hinted" : "", opts.hand && !afford ? "unafford" : ""].join(" ");
  return `<button class="${cls}" style="--suit:${s.color};--deep:${s.deep}" ${opts.hand ? `data-play="${card.id}"` : "disabled"}
    aria-label="${esc(card.name)}, ${s.name}, cost ${card.cost}, power ${card.power}">
    <span class="card-top"><b class="cost">${card.cost}</b><span class="suit-tag">${s.shape} ${s.name}</span><b class="pow">⚔${card.power}</b></span>
    ${cardArt(card.suit, s.color, s.deep, card.royal)}
    <span class="card-name">${esc(card.name)}</span>
    <span class="card-text">${esc(card.text)}</span>
    ${dmg ? `<span class="card-dmg ${isCounter ? "counter" : ""}">→ ${dmg.dmg} DMG${isCounter ? " · COUNTER!" : ""}</span>` : ""}
    ${opts.intent ? `<span class="intent-tag">⚠ INTENT — counter it!</span>` : ""}
  </button>`;
}

function campaignPips(run) {
  return RIVALS.map((r, i) =>
    `<span class="pip ${i < run.wins ? "won" : i === run.rivalIndex ? "now" : ""}" title="${esc(r.name)}">${i < run.wins ? "★" : i + 1}</span>`).join("");
}

export function titleHtml(run) {
  return `<section class="screen title-screen">
    <div class="title-wheel">${wheelSvg()}</div>
    <p class="kicker">48 CARDS · 4 SUITS · 5 RIVALS · 12 COMBOS · 6 BOONS</p>
    <h1>THORN <span>&amp;</span> TIDE</h1>
    <p class="tagline">Counter the season wheel: strike with the suit that beats your rival's,
    chain pairs into combos, and draft a boon after every rival you fell.</p>
    <div class="wheel-legend">
      <b style="color:#ff7a2f">▲ EMBER burns ● THORN</b><i>→</i>
      <b style="color:#57d95d">● THORN strangles ▼ TIDE</b><i>→</i>
      <b style="color:#2fd4ff">▼ TIDE drowns ▲ EMBER</b><i>·</i>
      <b style="color:#c084fc">◆ STAR counters all</b>
    </div>
    <button class="big-btn" data-action="start">▶ &nbsp;START THE DUEL LADDER</button>
    <p class="controls">Mouse: click a card to play it · Keys 1–7 play · H = hint · Enter = end turn · Weather boosts one suit each turn</p>
    <div class="rival-strip">${RIVALS.map((r) => `<span>${r.face} ${esc(r.name)} <b>${r.hp}♥</b></span>`).join("")}</div>
  </section>`;
}

export function duelHtml(run) {
  const d = run.duel, r = d.rival;
  const lane = d.lane.slice(-4).map((p) => `
    <div class="lane-card ${p.side}">
      <b style="color:${SUITS[p.card.suit].color}">${SUITS[p.card.suit].shape} ${esc(p.card.name)}</b>
      <span class="lane-dmg">-${p.dmg}</span><small>${esc(p.notes.join(" · "))}</small>
    </div>`).join("") || `<div class="lane-empty">The lane is empty — play a card that counters the intent!</div>`;
  return `<section class="screen duel-screen">
    <header class="hud">
      <div class="hud-left"><span class="logo">THORN &amp; TIDE</span>
        <span class="campaign">${campaignPips(run)}</span></div>
      <div class="hud-mid"><span class="weather">${esc(d.weather.name)} — ${esc(d.weather.text)}</span></div>
      <div class="hud-right"><span>SCORE <b>${run.score}</b></span><span>TURN <b>${d.turn}</b></span>
        <span>DECK <b>${d.deck.length}</b></span></div>
    </header>

    <div class="rival-row">
      <div class="fighter rival-fighter">
        <div class="face">${r.face}</div>
        <div class="fighter-info"><b>${esc(r.name)}</b><small>${esc(r.title)}</small>
          <div class="hp-line"><span class="hp-num">${d.rivalHp}/${d.rivalMax} ♥</span>${bar(d.rivalHp, d.rivalMax, "rival-bar")}</div>
          <small class="taunt">“${esc(r.taunt)}”</small></div>
      </div>
      <div class="rival-hand">
        <span class="row-label">RIVAL HAND — intent face-up, counter it</span>
        <div class="hand-row small-row">
          ${d.rivalHand.map((c) => cardHtml(run, c, { small: true, intent: d.intent && c.id === d.intent.id })).join("")}
        </div>
      </div>
      <div class="wheel-box">${wheelSvg()}<small>▲&gt;●&gt;▼&gt;▲ · ◆ wild</small></div>
    </div>

    <div class="lane-row">
      <span class="row-label">⚔ THE LANE — chain the same suit for COMBO damage</span>
      <div class="lane">${lane}</div>
      <div class="chain-meter">CHAIN <b>×${d.chain + 1}</b>${d.lastSuit ? ` <span style="color:${SUITS[d.lastSuit].color}">${SUITS[d.lastSuit].shape} ${SUITS[d.lastSuit].name}</span>` : ""}</div>
    </div>

    <div class="player-row">
      <div class="fighter player-fighter">
        <div class="face">🧙</div>
        <div class="fighter-info"><b>YOU · Duelist</b>
          <div class="hp-line"><span class="hp-num">${run.playerHp}/${run.playerMax} ♥</span>${bar(run.playerHp, run.playerMax, "player-bar")}</div>
          <div class="mana-line">MANA ${"◆".repeat(d.mana)}${"◇".repeat(Math.max(0, d.maxMana - d.mana))} <b>${d.mana}/${d.maxMana}</b></div>
          <small>${run.boons.length ? "Boons: " + run.boons.map((b) => BOONS.find((x) => x.id === b)?.icon).join(" ") : "No boons yet — fell a rival!"}</small>
        </div>
        <div class="actions">
          <button class="act-btn hint-btn" data-action="hint">💡 HINT (H)</button>
          <button class="act-btn end-btn" data-action="end">END TURN ⏎</button>
        </div>
      </div>
      <div class="player-hand">
        <span class="row-label">YOUR HAND — click to play (keys 1–7) · green tag = counters the intent</span>
        <div class="hand-row">${d.hand.map((c) => cardHtml(run, c, { hand: true })).join("")}</div>
      </div>
    </div>
    <footer class="log">${run.flash ? `<b class="flash">${esc(run.flash)}</b>` : esc(run.log[0] || "")}</footer>
    ${d.over ? overHtml(run) : ""}
  </section>`;
}

function overHtml(run) {
  const d = run.duel, won = d.over === "win";
  const last = run.rivalIndex >= RIVALS.length - 1;
  return `<div class="overlay"><div class="overlay-card ${won ? "win" : "loss"}">
    <div class="overlay-face">${won ? "🏆" : "💀"}</div>
    <h2>${won ? (last ? "QUEEN OF SEASONS FALLS!" : `${esc(d.rival.name)} DEFEATED!`) : "THE SEASONS CLAIM YOU"}</h2>
    <p>${won ? `Score ${run.score} · Life left ${run.playerHp}♥ · ${last ? "The wheel turns for you now." : "Choose a boon, then face the next rival."}`
             : `You fell to ${esc(d.rival.name)} on turn ${d.turn}. Score ${run.score}. Counter the intent, chain combos, watch the weather.`}</p>
    ${won && !last ? `<button class="big-btn" data-action="boon">✦ CHOOSE YOUR BOON</button>`
      : won ? `<button class="big-btn" data-action="restart">↻ PLAY AGAIN</button>`
      : `<button class="big-btn" data-action="restart">↻ TRY AGAIN</button>`}
  </div></div>`;
}

export function boonHtml(run) {
  const picks = BOONS.filter((b) => !run.boons.includes(b.id)).slice(0, 3);
  const next = RIVALS[run.rivalIndex + 1];
  return `<section class="screen boon-screen">
    <p class="kicker">RIVAL FELLED · SCORE ${run.score} · LIFE ${run.playerHp}/${run.playerMax}♥</p>
    <h1 class="boon-title">✦ DRAFT A BOON ✦</h1>
    <p class="tagline">One gift of the seasons, then ${next ? `${next.face} <b>${esc(next.name)}</b> (${next.hp}♥)` : "the crown"} awaits.</p>
    <div class="campaign big-pips">${campaignPips(run)}</div>
    <div class="boon-row">${picks.map((b) => `
      <button class="boon-card" data-boon="${b.id}"><span class="boon-icon">${b.icon}</span>
      <b>${esc(b.name)}</b><span>${esc(b.text)}</span></button>`).join("")}
    </div>
    <p class="controls">Boons stack for the whole ladder — mana and draw make combos sing.</p>
  </section>`;
}

export function endHtml(run, won) {
  return `<section class="screen title-screen">
    <div class="overlay-face huge">${won ? "👑" : "💀"}</div>
    <h1>${won ? "CHAMPION OF SEASONS" : "THE WHEEL TURNS ON"}</h1>
    <p class="tagline">${won ? "All five rivals felled. The counter wheel is yours."
      : "Every duelist falls sometime — counter harder next ladder."}</p>
    <p class="kicker">FINAL SCORE ${run.score} · RIVALS FELLED ${run.wins}/5 · LIFE ${run.playerHp}♥</p>
    <button class="big-btn" data-action="restart">↻ &nbsp;NEW LADDER</button>
  </section>`;
}

export function render(run, root) {
  root.innerHTML =
    run.screen === "title" ? titleHtml(run) :
    run.screen === "boon" ? boonHtml(run) :
    run.screen === "win" ? endHtml(run, true) :
    run.screen === "loss" ? endHtml(run, false) :
    duelHtml(run);
}
