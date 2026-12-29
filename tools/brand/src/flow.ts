// "Como funciona" (1120 x 600): um mapa de operações em papel.
import type { Copy, Post } from "./copy.ts";
import {
  baseCss,
  blindEye,
  grain,
  hazard,
  ink,
  mark,
  svgOpen,
  text,
  tidy,
  times,
} from "./kit.ts";

const w = 1120;
const h = 600;
const pen = "#2B2D1C"; // tinta do mapa

// Curvas de nível: anéis deformados em volta de alguns morros
const contours = (): string => {
  const hills: [number, number, number, number][] = [
    [150, 500, 9, 1.4],
    [460, 250, 11, 0.4],
    [1010, 130, 8, 2.2],
    [930, 540, 6, 3.1],
  ];
  return hills
    .flatMap(([hx, hy, rings, phase]) =>
      times(rings, (k) => {
        const r = 24 + k * 23;
        const points = times(48, (i) => {
          const a = (i / 48) * Math.PI * 2;
          const wobble =
            1 +
            0.13 * Math.sin(3 * a + phase + k * 0.18) +
            0.07 * Math.sin(5 * a - phase);
          return `${(hx + r * 1.35 * wobble * Math.cos(a)).toFixed(1)} ${(hy + r * wobble * Math.sin(a)).toFixed(1)}`;
        });
        return `<path d="M${points.join(" L")} Z" stroke-width="${k % 4 === 3 ? 1.6 : 0.8}"/>`;
      }),
    )
    .join("");
};

const crate = (x: number, y: number, k = 1): string => `
  <g transform="translate(${x} ${y}) scale(${k})">
    <rect x="-17" y="-13" width="34" height="26" rx="2" fill="${ink.olive}" stroke="${pen}" stroke-width="2"/>
    <path d="M-17 -4 H17 M-9 -13 V13 M9 -13 V13" stroke="${pen}" stroke-width="1.4"/>
    <circle r="7" fill="${ink.alert}" stroke="${pen}" stroke-width="1.6"/>
    <path d="M-2.6 0 h5.2 v3.6 h-5.2 Z M-1.6 0 v-1.6 a1.6 1.6 0 0 1 3.2 0 V0" fill="none" stroke="${ink.bone}" stroke-width="1.1"/>
  </g>`;

// Forte: a base
const fort = (x: number, y: number): string => `
  <g transform="translate(${x} ${y})" stroke="${pen}" stroke-width="2.6" stroke-linejoin="round">
    <path d="M-46 30 V-10 H-34 V-20 H-22 V-10 H-10 V-20 H10 V-10 H22 V-20 H34 V-10 H46 V30 Z" fill="${ink.moss}"/>
    <path d="M-11 30 V10 A11 11 0 0 1 11 10 V30 Z" fill="${pen}"/>
    <path d="M0 -20 V-58" fill="none"/>
    <path class="flag" d="M0 -58 H32 L25 -49 L32 -40 H0 Z" fill="${ink.brass}"/>
  </g>`;

// Torre inimiga com o holofote vendado
const tower = (x: number, y: number): string => `
  <g transform="translate(${x} ${y})" stroke="${pen}" stroke-width="2.6" stroke-linejoin="round">
    <path d="M-26 38 L-14 -14 M26 38 L14 -14 M-22 20 L18 4 M22 20 L-18 4" fill="none"/>
    <path d="M-25 -14 H25 V-44 H-25 Z" fill="${ink.alert}"/>
    <path d="M-32 -44 H32 L20 -58 H-20 Z" fill="${ink.alertDark}"/>
    <rect x="-20" y="-38" width="40" height="19" fill="${ink.bone}" stroke-width="1.6"/>
  </g>
  ${blindEye(x, y - 33, 0.72, pen)}`;

// Cancela: o posto de controle
const barrier = (x: number, y: number): string => `
  <g transform="translate(${x} ${y})" stroke="${pen}" stroke-width="2.6" stroke-linejoin="round">
    <path d="M-50 30 V-22 H-16 V30 Z" fill="${ink.moss}"/>
    <path d="M-56 -22 H-10 L-18 -36 H-48 Z" fill="${ink.olive}"/>
    <rect x="-43" y="-12" width="20" height="15" fill="${ink.bone}" stroke-width="1.8"/>
    <rect x="-8" y="-2" width="11" height="32" fill="${pen}"/>
    <g class="arm"><rect x="-4" y="-9" width="62" height="10" fill="url(#hazard)" stroke-width="2"/></g>
  </g>`;

const note = (
  x: number,
  y: number,
  nw: number,
  tilt: number,
  n: number,
  post: Post,
  color: string,
): string => `
  <g transform="rotate(${tilt} ${x + nw / 2} ${y + 80})">
    <rect x="${x + 4}" y="${y + 5}" width="${nw}" height="168" fill="${pen}" opacity="0.22"/>
    <rect x="${x}" y="${y}" width="${nw}" height="168" fill="#FBF6E6" stroke="${pen}" stroke-width="1.4"/>
    <rect x="${x}" y="${y}" width="${nw}" height="38" fill="${color}"/>
    ${text(x + 14, y + 28, `${n}`, "st", 27, ink.bone)}
    ${text(x + 36, y + 27, post.title, "st", 22, ink.bone, 'letter-spacing="0.6"')}
    ${text(x + 14, y + 64, post.who, "tb", 20, pen)}
    <path d="M${x + 14} ${y + 75} H${x + nw - 14}" stroke="${pen}" stroke-opacity="0.35"/>
    ${post.items.map((t, i) => text(x + 14, y + 98 + i * 25, t, "tx", 19, pen)).join("\n    ")}
    <circle cx="${x + nw / 2}" cy="${y - 1}" r="7" fill="${ink.alert}" stroke="${pen}" stroke-width="1.6"/>
    <circle cx="${x + nw / 2 - 2}" cy="${y - 3}" r="2" fill="#FFFFFF" opacity="0.7"/>
  </g>`;

const stamp = (
  x: number,
  y: number,
  label: string,
  color: string,
  kind: "yes" | "no",
  tilt: number,
  cls: string,
): string => `
  <g transform="rotate(${tilt} ${x} ${y})"><g class="${cls}">
    <rect x="${x - 86}" y="${y - 25}" width="172" height="50" rx="5" fill="${ink.paper}" stroke="${color}" stroke-width="4"/>
    <rect x="${x - 80}" y="${y - 19}" width="160" height="38" rx="2" fill="none" stroke="${color}" stroke-width="1.4"/>
    ${mark(x - 62, y, kind, color, 1.3)}
    ${text(x + 13, y + 9, label, "st", 25, color, 'text-anchor="middle" letter-spacing="0.8"')}
  </g></g>`;

export function flow(c: Copy["flow"]): string {
  const roadY = 214;
  const green = "#5D7420";

  const css = `${baseCss}
  .march{animation:march 1.4s linear infinite}
  @keyframes march{to{stroke-dashoffset:-28}}
  .convoy{animation:convoy 8s cubic-bezier(.45,0,.55,1) infinite}
  @keyframes convoy{0%,6%{transform:translateX(0)}40%,52%{transform:translateX(230px)}90%,100%{transform:translateX(446px)}}
  .flag{transform-box:fill-box;transform-origin:left center;animation:flag 2.4s ease-in-out infinite}
  @keyframes flag{50%{transform:scaleX(.82) skewY(5deg)}}
  .arm{transform-box:view-box;transform-origin:0 0;animation:arm 8s ease-in-out infinite}
  @keyframes arm{0%,78%{transform:rotate(0)}88%,96%{transform:rotate(-58deg)}100%{transform:rotate(0)}}
  .ok,.bad{transform-box:fill-box;transform-origin:center}
  .ok{animation:stamp 8s ease-out infinite}
  .bad{animation:stamp 8s ease-out -4s infinite}
  @keyframes stamp{0%,86%{transform:none}88%{transform:scale(1.16)}91%,100%{transform:none}}`;

  const grid = `
    <path d="${times(13, (i) => `M${40 + i * 80} 0 V${h}`).join(" ")} ${times(7, (i) => `M0 ${44 + i * 80} H${w}`).join(" ")}" stroke="${pen}" stroke-opacity="0.13" fill="none"/>`;

  return tidy(`${svgOpen(w, h, c.title, c.desc)}
  <style>${css}</style>
  <defs>${hazard}${grain}
    <clipPath id="frame"><rect width="${w}" height="${h}" rx="10"/></clipPath>
    <pattern id="hatch" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V12" stroke="${ink.alert}" stroke-width="3.4" stroke-opacity="0.42"/></pattern>
    <radialGradient id="old" cx="0.5" cy="0.45" r="0.75"><stop offset="0.6" stop-color="#7A6330" stop-opacity="0"/><stop offset="1" stop-color="#7A6330" stop-opacity="0.38"/></radialGradient>
  </defs>
  <g clip-path="url(#frame)">
    <rect width="${w}" height="${h}" fill="${ink.paper}"/>
    <g fill="none" stroke="#9A8C55" stroke-opacity="0.62">${contours()}</g>
    ${grid}
    <path transform="translate(-100 0)" d="M372 128 C450 96 640 100 716 132 C770 160 764 250 752 330 C748 430 700 474 560 472 C430 474 384 440 366 350 C346 270 340 160 372 128 Z" fill="url(#hatch)" stroke="${ink.alert}" stroke-width="3" stroke-dasharray="12 7"/>
    <path d="M373 0 V${h} M747 0 V${h}" stroke="#7A6330" stroke-opacity="0.28" stroke-width="2"/>
    <rect width="${w}" height="${h}" filter="url(#grain)" opacity="0.12"/>
    <rect width="${w}" height="${h}" fill="url(#old)"/>
    <rect x="0" y="0" width="${w}" height="92" fill="${ink.bunker}"/>
    <rect x="0" y="92" width="${w}" height="7" fill="url(#hazard)"/>
  </g>
  ${text(32, 62, c.title, "st", 43, ink.bone, 'letter-spacing="0.2"')}
  ${text(w - 32, 56, c.sheet, "mn", 14, ink.brass, 'text-anchor="end"')}

  <path d="M196 ${roadY} H400 M520 ${roadY} H708 M832 ${roadY} H1004 V262" stroke="${pen}" stroke-width="13" stroke-opacity="0.16" fill="none"/>
  <path class="march" d="M196 ${roadY} H400 M520 ${roadY} H708 M832 ${roadY} H1004 V262" stroke="${pen}" stroke-width="4" stroke-dasharray="16 12" fill="none"/>
  ${fort(141, 208)}
  ${tower(460, 204)}
  ${barrier(766, 208)}
  <g class="convoy">${crate(230, roadY, 1.15)}</g>

  ${note(36, 276, 210, -1.6, 1, c.base, green)}
  ${note(332, 276, 256, 1.2, 2, c.enemy, ink.alertDark)}
  ${note(642, 276, 248, -1, 3, c.gate, green)}

  ${stamp(1004, 300, c.opened, green, "yes", -7, "ok")}
  ${text(1004, 346, c.valid, "tb", 17, pen, 'text-anchor="middle"')}
  ${stamp(1004, 396, c.refused, "#B02E19", "no", 6, "bad")}
  ${text(1004, 444, c.tampered, "tb", 17, pen, 'text-anchor="middle"')}

  <rect x="32" y="502" width="${w - 64}" height="68" fill="${ink.bunker}" stroke="${pen}" stroke-width="2"/>
  <rect x="32" y="502" width="66" height="68" fill="${ink.alert}"/>
  <g fill="none" stroke="${ink.bone}" stroke-width="3"><circle cx="65" cy="536" r="14"/><path d="M65 514 V529 M65 543 V558 M43 536 H58 M72 536 H87"/></g>
  ${text(118, 532, c.lab.title, "st", 24, ink.brass, 'letter-spacing="0.5"')}
  ${text(118, 557, c.lab.text, "tx", 20, ink.bone)}
</svg>`);
}
