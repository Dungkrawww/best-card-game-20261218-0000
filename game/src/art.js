// art.js — every card face is drawn here as inline SVG: a creature silhouette
// per suit (flame beast, thorn beast, tide beast, star beast), never an image file.
const BODIES = {
  ember: (c, d) => `
    <path d="M50 8 C62 26 78 34 74 56 C71 74 60 84 50 84 C40 84 29 74 26 56 C22 34 38 26 50 8Z" fill="${c}"/>
    <path d="M50 30 C58 42 64 48 61 62 C59 72 54 76 50 76 C46 76 41 72 39 62 C36 48 42 42 50 30Z" fill="#ffd166"/>
    <circle cx="42" cy="56" r="3.4" fill="${d}"/><circle cx="58" cy="56" r="3.4" fill="${d}"/>
    <path d="M44 68 Q50 72 56 68" stroke="${d}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  thorn: (c, d) => `
    <circle cx="50" cy="52" r="30" fill="${c}"/>
    <path d="M50 22 L56 6 L62 24 M34 30 L24 16 L40 24 M66 30 L76 16 L60 24" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="40" cy="48" r="4" fill="${d}"/><circle cx="60" cy="48" r="4" fill="${d}"/>
    <path d="M40 64 Q50 58 60 64" stroke="${d}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
    <circle cx="50" cy="36" r="5" fill="#ff8fab"/>`,
  tide: (c, d) => `
    <path d="M14 62 Q30 34 50 40 Q74 30 88 52 Q74 46 66 56 Q84 62 80 78 Q50 92 20 78 Q12 70 14 62Z" fill="${c}"/>
    <path d="M24 72 Q38 62 50 70 Q64 62 78 72" stroke="#e0fbff" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="66" cy="50" r="4" fill="${d}"/>
    <path d="M30 44 Q36 26 50 22 Q44 36 46 44Z" fill="#a5f3fc"/>`,
  star: (c, d) => `
    <path d="M50 6 L60 38 L94 40 L67 60 L76 92 L50 72 L24 92 L33 60 L6 40 L40 38Z" fill="${c}"/>
    <circle cx="43" cy="50" r="3.6" fill="${d}"/><circle cx="57" cy="50" r="3.6" fill="${d}"/>
    <path d="M44 60 Q50 64 56 60" stroke="${d}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="50" cy="34" r="4" fill="#fff7cc"/>`,
};
export function cardArt(suit, color, deep, royal) {
  return `<svg viewBox="0 0 100 100" class="card-art" aria-hidden="true">
    <circle cx="50" cy="50" r="46" fill="${deep}" opacity="0.55"/>
    ${BODIES[suit](color, deep)}
    ${royal ? '<path d="M34 14 L42 4 L50 14 L58 4 L66 14 L62 22 L38 22Z" fill="#ffd166" stroke="#92600a" stroke-width="1.6"/>' : ""}
  </svg>`;
}
export function wheelSvg() {
  return `<svg viewBox="0 0 120 120" class="wheel" aria-label="Counter wheel: Ember beats Thorn, Thorn beats Tide, Tide beats Ember">
    <circle cx="60" cy="60" r="52" fill="none" stroke="#ffd166" stroke-width="3" stroke-dasharray="6 5"/>
    <text x="60" y="24" text-anchor="middle" font-size="21" fill="#ff7a2f">▲</text>
    <text x="94" y="82" text-anchor="middle" font-size="21" fill="#57d95d">●</text>
    <text x="26" y="82" text-anchor="middle" font-size="21" fill="#2fd4ff">▼</text>
    <text x="60" y="66" text-anchor="middle" font-size="19" fill="#c084fc">◆</text>
    <path d="M74 30 Q94 44 92 62" stroke="#ffd166" stroke-width="2.6" fill="none" marker-end="url(#ah)"/>
    <path d="M82 90 Q60 104 40 92" stroke="#ffd166" stroke-width="2.6" fill="none"/>
    <path d="M28 64 Q30 42 46 30" stroke="#ffd166" stroke-width="2.6" fill="none"/>
    <defs><marker id="ah" markerWidth="7" markerHeight="7" refX="4" refY="3" orient="auto"><path d="M0 0L7 3L0 6Z" fill="#ffd166"/></marker></defs>
  </svg>`;
}
