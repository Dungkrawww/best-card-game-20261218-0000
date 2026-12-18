// cards.js — the 48-card deck: four suits on a counter wheel, drawn by shape.
// Ember beats Thorn, Thorn beats Tide, Tide beats Ember, Star is wild royalty.
export const SUITS = {
  ember: { name: "EMBER", shape: "▲", beats: "thorn", color: "#ff7a2f", deep: "#7a2405", verb: "burns" },
  thorn: { name: "THORN", shape: "●", beats: "tide", color: "#57d95d", deep: "#14532d", verb: "strangles" },
  tide: { name: "TIDE", shape: "▼", beats: "ember", color: "#2fd4ff", deep: "#075985", verb: "drowns" },
  star: { name: "STAR", shape: "◆", beats: null, color: "#c084fc", deep: "#581c87", verb: "outshines" },
};
export const WHEEL = ["ember", "thorn", "tide"];

const ROSTER = {
  ember: [
    ["Cinder Imp", 1, 3, "Spark: +1 if weather is Heat"],
    ["Ash Hound", 2, 4, "Hunt: +2 vs THORN"],
    ["Coal Knight", 3, 6, "Guard: block 2 back"],
    ["Pyre Stag", 3, 7, "Charge: combo counts double"],
    ["Magma Serpent", 4, 8, "Melt: rival loses 1 mana"],
    ["Sun Herald", 5, 10, "Royal: draw a card"],
    ["Ember Fox", 2, 5, "Quick: refund 1 mana"],
    ["Forge Giant", 6, 12, "Siege: pierces guard"],
    ["Flame Dancer", 3, 6, "Twirl: +1 per chain"],
    ["Cinder Queen", 7, 14, "Royal: burn 3 more"],
    ["Spark Sprite", 1, 2, "Spark: draw on counter"],
    ["Obsidian Ram", 4, 9, "Ram: shake the table"],
  ],
  thorn: [
    ["Briar Cub", 1, 3, "Grow: +1 each round held"],
    ["Moss Archer", 2, 4, "Aim: +2 vs TIDE"],
    ["Thorn Knight", 3, 6, "Guard: block 2 back"],
    ["Vine Serpent", 3, 7, "Coil: combo counts double"],
    ["Ancient Oak", 5, 11, "Root: heal 3"],
    ["Rose Herald", 5, 10, "Royal: draw a card"],
    ["Fern Sprite", 2, 5, "Quick: refund 1 mana"],
    ["Briar Giant", 6, 12, "Siege: pierces guard"],
    ["Ivy Dancer", 3, 6, "Twirl: +1 per chain"],
    ["Thorn Queen", 7, 14, "Royal: heal 4"],
    ["Seed Sprite", 1, 2, "Seed: draw on counter"],
    ["Bramble Boar", 4, 9, "Charge: shake the table"],
  ],
  tide: [
    ["Brine Sprite", 1, 3, "Splash: +1 in Rain"],
    ["Reef Shark", 2, 5, "Bite: +2 vs EMBER"],
    ["Tide Knight", 3, 6, "Guard: block 2 back"],
    ["Wave Serpent", 3, 7, "Surge: combo counts double"],
    ["Deep Leviathan", 6, 12, "Tsunami: pierces guard"],
    ["Moon Herald", 5, 10, "Royal: draw a card"],
    ["Mist Fox", 2, 5, "Quick: refund 1 mana"],
    ["Coral Giant", 5, 11, "Reef: heal 3"],
    ["Foam Dancer", 3, 6, "Twirl: +1 per chain"],
    ["Tide Queen", 7, 14, "Royal: wave 3 more"],
    ["Droplet Imp", 1, 2, "Drop: draw on counter"],
    ["Storm Turtle", 4, 9, "Shell: block 4 back"],
  ],
  star: [
    ["Comet Child", 2, 5, "Wild: counters any suit"],
    ["Moon Herald", 4, 8, "Wild: draw a card"],
    ["Eclipse Knight", 5, 10, "Wild: guard 3"],
    ["Nova Serpent", 6, 12, "Wild: combo counts double"],
    ["Star Queen", 8, 16, "Royal wild: heal 5"],
    ["Meteor Imp", 1, 3, "Wild: spark"],
    ["Aurora Fox", 3, 7, "Wild: refund 2 mana"],
    ["Void Stag", 4, 9, "Wild: rival loses mana"],
    ["Twilight Dancer", 3, 6, "Wild: +1 per chain"],
    ["Sun King", 8, 15, "Royal wild: burn 4"],
    ["Falling Star", 2, 6, "Wild: fast strike"],
    ["Nebula Giant", 7, 13, "Wild: siege"],
  ],
};

let uid = 0;
export function buildDeck() {
  const deck = [];
  for (const suit of Object.keys(ROSTER)) {
    for (const [name, cost, power, text] of ROSTER[suit]) {
      deck.push({ id: ++uid, suit, name, cost, power, text, royal: /Queen|King|Herald/.test(name) });
    }
  }
  return deck; // exactly 48 cards
}

export const WEATHERS = [
  { id: "heat", name: "☀ EMBER HEAT", suit: "ember", text: "EMBER cards +2 power" },
  { id: "rain", name: "☂ MONSOON RAIN", suit: "tide", text: "TIDE cards +2 power" },
  { id: "bloom", name: "✿ BLOOM WIND", suit: "thorn", text: "THORN cards +2 power" },
  { id: "eclipse", name: "◐ ECLIPSE", suit: "star", text: "STAR cards +3 power" },
];

export const RIVALS = [
  { name: "PIP THE SPARK", title: "Rival 1 · Ember trickster", hp: 18, suit: "ember", face: "🦊", taunt: "Catch me if your cards can!" },
  { name: "MOTHER BRIAR", title: "Rival 2 · Thorn matriarch", hp: 24, suit: "thorn", face: "🦉", taunt: "The garden always wins, child." },
  { name: "CAPTAIN BRINE", title: "Rival 3 · Tide corsair", hp: 30, suit: "tide", face: "🦈", taunt: "The tide takes every hand." },
  { name: "THE ECLIPSE TWINS", title: "Rival 4 · Star royalty", hp: 36, suit: "star", face: "🌙", taunt: "We read your hand before you do." },
  { name: "QUEEN OF SEASONS", title: "Final rival · all four suits", hp: 44, suit: "ember", face: "👑", taunt: "Turn the wheel, or be turned by it." },
];

export const BOONS = [
  { id: "heart", icon: "♥", name: "SEASON HEART", text: "+8 max life and heal 8" },
  { id: "mana", icon: "◆", name: "STAR SIPHON", text: "+1 mana every turn" },
  { id: "combo", icon: "✦", name: "CHAIN OF THORNS", text: "Combos deal +2 more" },
  { id: "draw", icon: "🃏", name: "WIDE HAND", text: "Draw +1 card each turn" },
  { id: "guard", icon: "⛨", name: "TIDE AEGIS", text: "Block 2 damage every turn" },
  { id: "power", icon: "▲", name: "EMBER CORE", text: "Every card +1 power" },
];

export function counters(attackerSuit, defenderSuit) {
  if (attackerSuit === "star") return true;
  return SUITS[attackerSuit].beats === defenderSuit;
}
