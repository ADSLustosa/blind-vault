// Banner (1120 x 480): a porta do cofre, que também é um disco de cifra.
import type { Copy } from "./copy.ts";
import {
  baseCss,
  blindEye,
  esc,
  grain,
  hazard,
  ink,
  mark,
  polar,
  svgOpen,
  text,
  tidy,
  times,
} from "./kit.ts";

const w = 1120;
const h = 480;
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const cx = 868;
const cy = 212;

// Letras em volta de um anel, como nos discos de cifra
const cipherRing = (
  r: number,
  size: number,
  color: string,
  shift: number,
): string =>
  times(26, (i) => {
    const angle = (i * 360) / 26;
    const [x, y] = polar(cx, cy, r, angle - 90);
    const letter = alphabet[(i + shift) % 26] ?? "";
    return `<text x="${x}" y="${y}" class="mn" font-size="${size}" fill="${color}" text-anchor="middle" transform="rotate(${angle.toFixed(2)} ${x} ${y})" dy="5">${letter}</text>`;
  }).join("");

const ticks = (n: number, r1: number, r2: number, color: string): string =>
  `<path d="${times(n, (i) => {
    const a = (i * 360) / n;
    const [x1, y1] = polar(cx, cy, r1, a);
    const [x2, y2] = polar(cx, cy, r2, a);
    return `M${x1} ${y1} L${x2} ${y2}`;
  }).join(" ")}" stroke="${color}" stroke-width="1.6" fill="none"/>`;

const door = (): string => {
  const bolts = times(12, (i) => {
    const a = i * 30 + 15;
    return `
    <g transform="rotate(${a} ${cx} ${cy})">
      <g class="bolt">
        <rect x="${cx + 158}" y="${cy - 12}" width="42" height="24" rx="3" fill="url(#boltMetal)" stroke="${ink.night}" stroke-width="1.5"/>
        <path d="M${cx + 188} ${cy - 12} V${cy + 12}" stroke="${ink.night}" stroke-opacity="0.5" stroke-width="2"/>
      </g>
    </g>`;
  }).join("");
  const rivets = times(24, (i) => {
    const [x, y] = polar(cx, cy, 150, i * 15);
    return `<circle cx="${x}" cy="${y}" r="4.2" fill="url(#rivet)"/>`;
  }).join("");
  const spokes = times(
    5,
    (i) => `
      <g transform="rotate(${i * 72} ${cx} ${cy})">
        <path d="M${cx - 5} ${cy - 20} L${cx - 3.5} ${cy - 62} H${cx + 3.5} L${cx + 5} ${cy - 20} Z" fill="url(#brassV)"/>
        <circle cx="${cx}" cy="${cy - 64}" r="9" fill="url(#brass)" stroke="${ink.night}" stroke-width="1.5"/>
      </g>`,
  ).join("");

  return `
    <!-- vão na parede -->
    <circle cx="${cx}" cy="${cy}" r="207" fill="${ink.night}"/>
    <circle cx="${cx}" cy="${cy}" r="203" fill="none" stroke="url(#hazard)" stroke-width="13"/>
    <circle cx="${cx}" cy="${cy}" r="194" fill="${ink.night}" stroke="${ink.steelDark}" stroke-width="3"/>
    ${bolts}
    <!-- folha da porta -->
    <circle cx="${cx}" cy="${cy}" r="172" fill="url(#steelFace)" stroke="${ink.night}" stroke-width="3"/>
    <circle cx="${cx}" cy="${cy}" r="169" fill="none" stroke="#FFFFFF" stroke-opacity="0.28" stroke-width="1.5"/>
    ${rivets}
    <circle cx="${cx}" cy="${cy}" r="137" fill="${ink.bunker}" stroke="${ink.night}" stroke-width="4"/>
    <!-- anéis de cifra -->
    <g class="ringA">
      <circle cx="${cx}" cy="${cy}" r="119" fill="none" stroke="${ink.concreteLight}" stroke-width="28"/>
      ${ticks(26, 105, 110, ink.steel)}
      ${cipherRing(121, 15, ink.bone, 0)}
    </g>
    <g class="ringB">
      <circle cx="${cx}" cy="${cy}" r="92" fill="none" stroke="${ink.olive}" stroke-width="24"/>
      ${ticks(26, 80, 84, ink.khaki)}
      ${cipherRing(92, 13, ink.bone, 11)}
    </g>
    <circle cx="${cx}" cy="${cy}" r="78" fill="url(#steelInner)" stroke="${ink.night}" stroke-width="3"/>
    <!-- marca de leitura do disco -->
    <path d="M${cx} ${cy - 99} l-9 -17 v-22 h18 v22 Z" fill="${ink.alert}" stroke="${ink.night}" stroke-width="1.5"/>
    <!-- volante -->
    <g class="wheel">
      <circle cx="${cx}" cy="${cy}" r="50" fill="none" stroke="${ink.night}" stroke-width="13"/>
      <circle cx="${cx}" cy="${cy}" r="50" fill="none" stroke="url(#brass)" stroke-width="9"/>
      ${spokes}
    </g>
    <circle cx="${cx}" cy="${cy}" r="29" fill="${ink.bunker}" stroke="url(#brass)" stroke-width="5"/>
    ${blindEye(cx, cy - 3, 1, ink.bone)}
    <!-- dobradiças -->
    ${[-78, 78]
      .map(
        (dy) => `
    <rect x="${cx + 168}" y="${cy + dy - 25}" width="66" height="50" rx="5" fill="url(#boltMetal)" stroke="${ink.night}" stroke-width="2.5"/>
    <circle cx="${cx + 217}" cy="${cy + dy - 13}" r="4" fill="${ink.night}"/><circle cx="${cx + 217}" cy="${cy + dy + 13}" r="4" fill="${ink.night}"/>`,
      )
      .join("")}`;
};

// Rotores: a senha digitada em cima, o que o servidor vê embaixo
const rotors = (c: Copy["banner"]): string => {
  const plain = "PASSWORD";
  const cipher = "Q7X#K2V9";
  const x0 = 170;
  const cell = 40;
  const top = 296;
  const bottom = 344;
  return `
    ${text(44, top + 25, c.typed, "mn", 14, ink.khaki)}
    ${text(44, bottom + 25, c.seen, "mn", 14, ink.brass)}
    ${[...plain]
      .map((ch, i) => {
        const x = x0 + i * (cell + 4);
        const reel = [
          ...`${cipher[i]}${alphabet.slice(i * 2, i * 2 + 5)}${cipher[i]}`,
        ];
        return `
    <rect x="${x}" y="${top}" width="${cell}" height="38" rx="3" fill="${ink.concrete}" stroke="${ink.concreteLight}"/>
    ${text(x + cell / 2, top + 27, ch, "mn", 20, ink.khaki, 'text-anchor="middle"')}
    <rect x="${x}" y="${bottom}" width="${cell}" height="38" rx="3" fill="url(#rotor)" stroke="${ink.brassDark}"/>
    <g clip-path="url(#cell${i})"><g class="reel" style="animation-delay:${(i * 0.14).toFixed(2)}s">
      ${reel.map((g, j) => `<text x="${x + cell / 2}" y="${bottom + 27 - j * 38}" class="mn" font-size="20" fill="${ink.brass}" text-anchor="middle">${esc(g)}</text>`).join("")}
    </g></g>`;
      })
      .join("")}`;
};

export function banner(c: Copy["banner"]): string {
  const clips = times(
    8,
    (i) =>
      `<clipPath id="cell${i}"><rect x="${170 + i * 44}" y="345" width="40" height="36"/></clipPath>`,
  ).join("");

  const logY = 420;
  const log = c.attacks
    .map((attack, i) => {
      const x = 196 + i * 310;
      return `
    <g class="hit h${i}">
      ${mark(x, logY + 30, "no", ink.alert, 1.3)}
      ${text(x + 16, logY + 36, attack, "tb", 19, ink.bone)}
      ${text(x + 244, logY + 35, c.refused, "mn", 13, ink.go, 'text-anchor="end"')}
    </g>`;
    })
    .join("");

  // Impactos que batem na porta e não passam
  const impacts = [212, 318, 148]
    .map((a, i) => {
      const [x, y] = polar(cx, cy, 203, a);
      const [fx, fy] = polar(cx, cy, 330, a);
      return `
    <path class="tracer t${i}" d="M${fx} ${fy} L${x} ${y}" stroke="${ink.alert}" stroke-width="3" stroke-dasharray="26 400" fill="none"/>
    <circle class="boom b${i}" cx="${x}" cy="${y}" r="16" fill="none" stroke="${ink.brass}" stroke-width="3" opacity="0"/>`;
    })
    .join("");

  const css = `${baseCss}
  .ringA,.ringB,.wheel{transform-box:view-box;transform-origin:${cx}px ${cy}px}
  .ringA{animation:turn 60s linear infinite}
  .ringB{animation:turn 38s linear infinite reverse}
  .wheel{animation:wheel 9s cubic-bezier(.6,0,.3,1) infinite}
  @keyframes turn{to{transform:rotate(360deg)}}
  @keyframes wheel{0%,20%{transform:rotate(0)}45%,70%{transform:rotate(144deg)}95%,100%{transform:rotate(0)}}
  .bolt{animation:lock 9s cubic-bezier(.6,0,.3,1) infinite}
  @keyframes lock{0%,20%{transform:translateX(0)}45%,68%{transform:translateX(-16px)}90%,100%{transform:translateX(0)}}
  .reel{animation:reel 4.5s cubic-bezier(.3,.1,.2,1) infinite}
  @keyframes reel{0%{transform:translateY(0)}35%,100%{transform:translateY(228px)}}
  .beacon{animation:beacon 1.8s ease-in-out infinite}
  @keyframes beacon{50%{opacity:.25}}
  .tracer{stroke-dashoffset:26;animation:shot 9s linear infinite}
  .boom{transform-box:fill-box;transform-origin:center;animation:boom 9s ease-out infinite}
  @keyframes shot{0%{stroke-dashoffset:26}3%,100%{stroke-dashoffset:-140}}
  @keyframes boom{0%,2.5%{opacity:0;transform:scale(.2)}4%{opacity:1}10%{opacity:0;transform:scale(2.2)}100%{opacity:0}}
  .t1,.b1{animation-delay:3s}.t2,.b2{animation-delay:6s}
  .hit{animation:hit 9s ease-out infinite}.h1{animation-delay:3s}.h2{animation-delay:6s}
  @keyframes hit{0%,4%{opacity:.45}6%,34%{opacity:1}45%,100%{opacity:.45}}`;

  return tidy(`${svgOpen(w, h, "blind-vault", c.desc)}
  <style>${css}</style>
  <defs>${hazard}${grain}${clips}
    <clipPath id="frame"><rect width="${w}" height="${h}" rx="10"/></clipPath>
    <radialGradient id="lamp" cx="0.78" cy="0.42" r="0.7"><stop offset="0" stop-color="#59603F"/><stop offset="0.55" stop-color="${ink.concrete}"/><stop offset="1" stop-color="${ink.bunker}"/></radialGradient>
    <linearGradient id="shade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${ink.night}" stop-opacity="0.92"/><stop offset="0.45" stop-color="${ink.night}" stop-opacity="0.72"/><stop offset="0.68" stop-color="${ink.night}" stop-opacity="0"/></linearGradient>
    <linearGradient id="steelFace" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D3D6C8"/><stop offset="0.3" stop-color="#7E8374"/><stop offset="0.5" stop-color="#B7BBAB"/><stop offset="0.75" stop-color="#636859"/><stop offset="1" stop-color="#3E4237"/></linearGradient>
    <linearGradient id="steelInner" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9A9F8E"/><stop offset="0.5" stop-color="#5A5F50"/><stop offset="1" stop-color="#34382C"/></linearGradient>
    <linearGradient id="boltMetal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6D7263"/><stop offset="0.35" stop-color="#C6CABB"/><stop offset="1" stop-color="#4A4E42"/></linearGradient>
    <linearGradient id="brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE09A"/><stop offset="0.45" stop-color="${ink.brass}"/><stop offset="1" stop-color="${ink.brassDark}"/></linearGradient>
    <linearGradient id="brassV" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFE09A"/><stop offset="1" stop-color="${ink.brassDark}"/></linearGradient>
    <linearGradient id="rotor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0A0B07"/><stop offset="0.5" stop-color="#2E2714"/><stop offset="1" stop-color="#0A0B07"/></linearGradient>
    <radialGradient id="rivet" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#F2F4E8"/><stop offset="1" stop-color="#4A4E42"/></radialGradient>
    <radialGradient id="alarm"><stop offset="0" stop-color="${ink.alert}" stop-opacity="0.75"/><stop offset="1" stop-color="${ink.alert}" stop-opacity="0"/></radialGradient>
  </defs>
  <g clip-path="url(#frame)">
    <rect width="${w}" height="${h}" fill="url(#lamp)"/>
    <path d="M0 140 H${w} M0 280 H${w} M210 0 V140 M620 0 V140 M400 140 V280 M640 280 V420 M180 280 V420 M1100 0 V420" stroke="${ink.night}" stroke-opacity="0.55" stroke-width="3" fill="none"/>
    <rect width="${w}" height="${h}" filter="url(#grain)" opacity="0.13"/>
    ${text(700, 40, c.wall, "st", 24, ink.khaki, 'opacity="0.4" text-anchor="end" letter-spacing="2"')}
    <rect width="${w}" height="${h}" fill="url(#shade)"/>
    ${door()}
    ${impacts}
    <circle class="beacon" cx="1082" cy="34" r="70" fill="url(#alarm)"/>
    <rect x="1066" y="0" width="32" height="13" fill="${ink.steelDark}"/>
    <path d="M1069 13 H1095 V26 A13 13 0 0 1 1069 26 Z" fill="${ink.alert}"/>
    <rect x="0" y="${logY}" width="${w}" height="60" fill="${ink.night}"/>
    <rect x="0" y="${logY}" width="${w}" height="8" fill="url(#hazard)"/>
  </g>
  ${text(44, 56, c.file, "mn", 14, ink.brass, 'letter-spacing="0.5"')}
  <text x="40" y="164" class="st" font-size="114" fill="${ink.bone}" letter-spacing="-1">BLIND<tspan fill="${ink.alert}">-</tspan><tspan fill="${ink.brass}">VAULT</tspan></text>
  ${text(44, 219, c.tagline[0], "tx", 30, ink.khaki)}
  ${text(44, 255, c.tagline[1], "tb", 30, ink.bone)}
  ${rotors(c)}
  ${text(44, logY + 36, c.log, "mn", 14, ink.alert, 'letter-spacing="1"')}
  ${log}
</svg>`);
}
