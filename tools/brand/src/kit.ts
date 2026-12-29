// Base visual do blind-vault: um bunker militar.
//
// A identidade é só deste repositório: aço, oliva, latão, papel de mapa e
// vermelho de alerta. As regras de leitura valem para todos os projetos:
// - desenhar na largura em que o README é lido (~830 px no GitHub);
// - nenhum texto abaixo de 13 unidades (~10 px na tela);
// - animação só em CSS (o GitHub bloqueia scripts em SVG);
// - o desenho parado já é completo: a animação destaca, nunca esconde.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const ink = {
  night: "#0F110B",
  bunker: "#1A1D13",
  concrete: "#2A2E20",
  concreteLight: "#3D4230",
  olive: "#5C6638",
  moss: "#8C9A5B",
  khaki: "#C9BE94",
  bone: "#F0E8CF",
  paper: "#E4D9B8",
  brass: "#E0A63A",
  brassDark: "#8A5F17",
  steel: "#A9AD9F",
  steelDark: "#565B50",
  alert: "#E2492F",
  alertDark: "#8E2415",
  go: "#A6C653",
} as const;

const fontsDir = join(dirname(fileURLToPath(import.meta.url)), "..", "fonts");

const font = (family: string, file: string, weight: number): string => {
  const data = readFileSync(join(fontsDir, file)).toString("base64");
  return `@font-face{font-family:"${family}";font-weight:${weight};src:url(data:font/woff2;base64,${data}) format("woff2");}`;
};

export const baseCss = `
${font("BV Stencil", "stencil-black.woff2", 900)}
${font("BV Text", "condensed-medium.woff2", 500)}
${font("BV Text", "condensed-bold.woff2", 700)}
${font("BV Mono", "cockpit-mono.woff2", 400)}
.st{font-family:"BV Stencil",Impact,sans-serif;font-weight:900}
.tx{font-family:"BV Text","Arial Narrow",sans-serif;font-weight:500}
.tb{font-family:"BV Text","Arial Narrow",sans-serif;font-weight:700}
.mn{font-family:"BV Mono",ui-monospace,monospace}
@media (prefers-reduced-motion: reduce){*{animation:none!important}}
`;

export const esc = (s: string): string =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

// O pre-commit remove espaços no fim das linhas e exige uma quebra final.
export const tidy = (svg: string): string =>
  `${svg
    .split("\n")
    .map((line) => line.trimEnd())
    .filter((line, i, all) => line !== "" || all[i - 1] !== "")
    .join("\n")
    .trim()}\n`;

export const svgOpen = (
  w: number,
  h: number,
  title: string,
  desc: string,
): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="t d">
  <title id="t">${esc(title)}</title>
  <desc id="d">${esc(desc)}</desc>`;

type FontClass = "st" | "tx" | "tb" | "mn";

export const text = (
  x: number,
  y: number,
  content: string,
  cls: FontClass,
  size: number,
  fill: string,
  extra = "",
): string =>
  `<text x="${x}" y="${y}" class="${cls}" font-size="${size}" fill="${fill}"${extra ? ` ${extra}` : ""}>${esc(content)}</text>`;

// Ponto numa circunferência, com casas fixas para o arquivo ser reproduzível.
export const polar = (
  cx: number,
  cy: number,
  r: number,
  degrees: number,
): [number, number] => {
  const a = (degrees * Math.PI) / 180;
  return [
    Number((cx + r * Math.cos(a)).toFixed(2)),
    Number((cy + r * Math.sin(a)).toFixed(2)),
  ];
};

export const times = <T>(n: number, make: (i: number) => T): T[] =>
  Array.from({ length: n }, (_, i) => make(i));

// Números "aleatórios" sempre iguais: o CI exige o mesmo arquivo a cada geração.
export const seeded = (seed: number): (() => number) => {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
};

export const mark = (
  cx: number,
  cy: number,
  kind: "yes" | "no",
  color: string,
  k = 1,
): string => {
  const p = (dx: number, dy: number): string =>
    `${(cx + dx * k).toFixed(1)} ${(cy + dy * k).toFixed(1)}`;
  const d =
    kind === "yes"
      ? `M${p(-5, 0)} L${p(-1.5, 4)} L${p(5.5, -4.5)}`
      : `M${p(-4, -4)} L${p(4, 4)} M${p(4, -4)} L${p(-4, 4)}`;
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${2.6 * k}" stroke-linecap="square"/>`;
};

// Olho fechado: o servidor guarda, mas não vê.
export const blindEye = (
  cx: number,
  cy: number,
  k: number,
  color: string,
): string => `
  <g transform="translate(${cx} ${cy}) scale(${k})" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round">
    <path d="M-17 -4 C-10 7 10 7 17 -4"/>
    <path d="M-12.5 2 L-17 9 M-4.5 5 L-6 13 M4.5 5 L6 13 M12.5 2 L17 9"/>
  </g>`;

export const hazard = `
  <pattern id="hazard" width="28" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
    <rect width="28" height="28" fill="${ink.night}"/><rect width="14" height="28" fill="${ink.brass}"/>
  </pattern>`;

export const grain = `
  <filter id="grain" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="7"/>
    <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 0.9  0 0 0 0.55 -0.2"/>
  </filter>`;
