// Arquitetura (1120 x 760): corte de um bunker. O chão é a fronteira de confiança.
import type { Copy, NodeId, RoomId, SurfaceId } from "./copy.ts";
import {
  baseCss,
  blindEye,
  grain,
  hazard,
  ink,
  mark,
  polar,
  seeded,
  svgOpen,
  text,
  tidy,
  times,
} from "./kit.ts";

// Última etapa do roadmap já mesclada. Atualizar a cada etapa concluída.
export const builtThroughStage = 1;

// Etapas do roadmap que entregam cada componente (primeira e última).
export const deliveredIn: Record<NodeId, [number, number]> = {
  core: [2, 4],
  api: [5, 5],
  postgres: [5, 5],
  web: [6, 7],
  lab: [8, 8],
  model: [9, 9],
  delivery: [10, 10],
};

const w = 1120;
const h = 760;
const ground = 356;
const roomTop = 470;
const roomW = 246;
const roomX = (i: number): number => 38 + i * 266;

// ---- Instalações na superfície (origem: centro da base) ----
const line = `stroke="${ink.night}" stroke-width="2.4" stroke-linejoin="round"`;

const surface: Record<SurfaceId, string> = {
  // Antena: a API
  api: `
    <path d="M-24 0 L-5 -118 M24 0 L5 -118 M-20 -24 L16 -48 M20 -24 L-16 -48 M-14 -62 L10 -86 M14 -62 L-10 -86" stroke="${ink.steel}" stroke-width="3.4" fill="none"/>
    <path d="M-5 -118 H5 V-134 H-5 Z" fill="${ink.alert}"/>
    <g fill="none" stroke="${ink.alert}" stroke-width="3.4" stroke-linecap="round">
      <path class="wave w1" d="M14 -138 A18 18 0 0 1 14 -114 M-14 -138 A18 18 0 0 0 -14 -114"/>
      <path class="wave w2" d="M25 -146 A32 32 0 0 1 25 -106 M-25 -146 A32 32 0 0 0 -25 -106"/>
    </g>
    <path d="M-52 0 V-30 H-24 V0 Z" fill="${ink.steelDark}" ${line}/>`,
  // Tanques: o banco de dados
  postgres: `
    ${[-42, 6]
      .map(
        (x, i) => `
    <path d="M${x} 0 V${-84 + i * 18} A22 9 0 0 1 ${x + 44} ${-84 + i * 18} V0 Z" fill="${i ? "#7C8170" : ink.steel}" ${line}/>
    <path d="M${x} ${-58 + i * 14} A22 9 0 0 0 ${x + 44} ${-58 + i * 14} M${x} ${-32 + i * 8} A22 9 0 0 0 ${x + 44} ${-32 + i * 8}" fill="none" stroke="${ink.night}" stroke-width="2"/>`,
      )
      .join("")}`,
  // Lançador: o Attack Lab
  lab: `
    <g transform="rotate(-32 -20 -36)">
      <rect x="-26" y="-62" width="92" height="30" fill="${ink.olive}" ${line}/>
      ${[0, 1, 2].map((i) => `<path d="M66 ${-58 + i * 9} h14 l9 3 l-9 3 h-14 Z" fill="${ink.alert}" ${line}/>`).join("")}
    </g>
    <path d="M-58 -14 V-34 H18 V-52 H44 L58 -34 V-14 Z" fill="${ink.alertDark}" ${line}/>
    <path d="M26 -46 H41 L50 -34 H26 Z" fill="${ink.khaki}" ${line}/>
    ${[-40, -14, 38].map((x) => `<circle cx="${x}" cy="-10" r="11" fill="${ink.night}" stroke="${ink.steel}" stroke-width="4"/>`).join("")}`,
};

// ---- Cenas das salas (origem: canto superior esquerdo, 246 x 118) ----
const amber = ink.brass;

const rooms: Record<RoomId, string> = {
  // Mesa de comando com telas
  web: `
    <rect x="48" y="20" width="84" height="56" rx="3" fill="${ink.night}" stroke="${ink.steel}" stroke-width="3"/>
    <rect x="140" y="30" width="58" height="46" rx="3" fill="${ink.night}" stroke="${ink.steel}" stroke-width="3"/>
    ${[0, 1, 2].map((i) => `<circle cx="61" cy="${35 + i * 13}" r="3.4" fill="${ink.go}"/><path d="M71 ${35 + i * 13} H${[118, 106, 112][i]}" stroke="${ink.khaki}" stroke-width="4"/>`).join("")}
    <path class="scope" d="M147 56 H158 L163 42 L171 68 L176 52 H191" fill="none" stroke="${amber}" stroke-width="2.6"/>
    <path d="M28 118 L38 88 H208 L218 118 Z" fill="${ink.olive}" ${line}/>
    <path d="${times(9, (i) => `M${56 + i * 16} 99 h8`).join(" ")}" stroke="${ink.bone}" stroke-width="4"/>`,
  // Máquina de cifra com rotores
  core: `
    <rect x="42" y="40" width="162" height="78" rx="5" fill="#4A3A1E" ${line}/>
    <rect x="50" y="48" width="146" height="34" fill="${ink.night}"/>
    ${[0, 1, 2, 3]
      .map((i) => {
        const x = 72 + i * 34;
        return `<g><rect x="${x - 13}" y="22" width="26" height="56" rx="6" fill="url(#rotorMetal)" ${line}/>
      <rect x="${x - 9}" y="40" width="18" height="21" fill="${ink.bone}"/>
      <text x="${x}" y="56" class="mn" font-size="15" fill="${ink.night}" text-anchor="middle">${"K7QX"[i]}</text></g>`;
      })
      .join("")}
    ${times(14, (i) => `<circle class="lampk l${i % 4}" cx="${64 + (i % 7) * 20}" cy="${92 + Math.floor(i / 7) * 15}" r="5" fill="${i % 5 === 2 ? amber : ink.steelDark}" stroke="${ink.night}" stroke-width="1.5"/>`).join("")}`,
  // Radar de reconhecimento
  model: `
    <circle cx="123" cy="66" r="52" fill="#14200D" stroke="${ink.steel}" stroke-width="5"/>
    <g fill="none" stroke="${ink.go}" stroke-opacity="0.45" stroke-width="1.5"><circle cx="123" cy="66" r="34"/><circle cx="123" cy="66" r="17"/><path d="M71 66 H175 M123 14 V118"/></g>
    <path class="radar" d="M123 66 L${polar(123, 66, 49, -62).join(" ")} A49 49 0 0 1 ${polar(123, 66, 49, -18).join(" ")} Z" fill="${ink.go}" fill-opacity="0.38"/>
    <circle class="blip" cx="147" cy="46" r="5" fill="${ink.alert}"/><circle class="blip" cx="100" cy="86" r="4" fill="${amber}"/>`,
  // Inspeção: lupa sobre a caixa
  delivery: `
    <path d="M30 104 H216 V118 H30 Z" fill="${ink.steelDark}" ${line}/>
    ${times(6, (i) => `<circle cx="${46 + i * 31}" cy="111" r="4" fill="${ink.night}"/>`).join("")}
    <rect x="58" y="50" width="86" height="54" fill="${ink.olive}" ${line}/>
    <path d="M58 66 H144 M80 50 V104 M122 50 V104" stroke="${ink.night}" stroke-width="2"/>
    <g class="lens"><path d="M172 76 L198 100" stroke="${ink.brassDark}" stroke-width="9" stroke-linecap="round"/>
    <circle cx="152" cy="56" r="28" fill="${ink.bone}" fill-opacity="0.9" stroke="${amber}" stroke-width="6"/>${mark(152, 56, "yes", "#5D7420", 2.2)}</g>`,
};

export function architecture(a: Copy["arch"]): string {
  const rand = seeded(42);
  const stones = times(70, () => {
    const x = Math.round(rand() * w);
    const y = Math.round(ground + 22 + rand() * (h - ground - 30));
    const r = (2 + rand() * 5).toFixed(1);
    return `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${(Number(r) * 0.6).toFixed(1)}"/>`;
  }).join("");
  const stars = times(40, () => {
    const x = Math.round(rand() * w);
    const y = Math.round(100 + rand() * 90);
    return `<circle cx="${x}" cy="${y}" r="${(0.6 + rand()).toFixed(1)}"/>`;
  }).join("");

  const badge = (id: NodeId, right: number, y: number): string => {
    const [first, last] = deliveredIn[id];
    const live = last <= builtThroughStage;
    const label = live
      ? a.built
      : first === last
        ? `${a.stage} ${first}`
        : `${a.stages} ${first}–${last}`;
    const bw = Math.round(label.length * 8.7 + 18);
    return `<rect x="${right - bw}" y="${y}" width="${bw}" height="24" fill="${live ? ink.go : ink.night}" stroke="${live ? ink.night : ink.brass}" stroke-width="1.5"${live ? "" : ' stroke-dasharray="5 4"'}/>
    ${text(right - bw / 2, y + 17, label, "mn", 13, live ? ink.night : ink.brass, 'text-anchor="middle"')}`;
  };

  const surfaceOrder: SurfaceId[] = ["api", "postgres", "lab"];
  const surfaceX = [150, 712, 966];
  const installations = surfaceOrder
    .map((id, i) => {
      const x = surfaceX[i] ?? 0;
      return `<g transform="translate(${x} ${ground})">${surface[id]}</g>`;
    })
    .join("");
  const plates: Record<SurfaceId, [number, number]> = {
    api: [204, 196],
    postgres: [566, 160],
    lab: [842, 160],
  };
  const surfacePlates = surfaceOrder
    .map((id) => {
      const [x, y] = plates[id];
      const n = a.nodes[id];
      return `
    ${text(x, y + 13, n.tech, "mn", 13, ink.brass)}
    ${text(x, y + 41, n.title, "st", 27, ink.bone)}
    ${text(x, y + 64, n.detail, "tx", 19, ink.khaki)}
    ${badge(id, x + (id === "api" ? 82 : 240), id === "api" ? y + 76 : y - 14)}`;
    })
    .join("");

  const roomOrder: RoomId[] = ["web", "core", "model", "delivery"];
  const roomSvg = roomOrder
    .map((id, i) => {
      const x = roomX(i);
      const n = a.nodes[id];
      return `
    <rect x="${x}" y="${roomTop}" width="${roomW}" height="246" fill="url(#roomLight)" stroke="${ink.night}" stroke-width="3"/>
    <path d="M${x + roomW / 2} ${roomTop} v9" stroke="${ink.night}" stroke-width="3"/>
    <path d="M${x + roomW / 2 - 15} ${roomTop + 17} L${x + roomW / 2 - 8} ${roomTop + 8} H${x + roomW / 2 + 8} L${x + roomW / 2 + 15} ${roomTop + 17} Z" fill="${ink.brass}"/>
    <g transform="translate(${x} ${roomTop + 22})">${rooms[id]}</g>
    <rect x="${x + 1.5}" y="${roomTop + 140}" width="${roomW - 3}" height="104.5" fill="${ink.night}" fill-opacity="0.86"/>
    ${text(x + 14, roomTop + 163, n.tech, "mn", 13, ink.brass)}
    ${badge(id, x + roomW - 10, roomTop + 147)}
    ${text(x + 14, roomTop + 199, n.title, "st", 28, ink.bone)}
    ${text(x + 14, roomTop + 226, n.detail, "tx", 20, ink.khaki)}`;
    })
    .join("");

  // Poço com a porta blindada: a única passagem
  const sx = 437;
  const shaft = `
    <rect x="${sx - 56}" y="${ground - 34}" width="112" height="${roomTop - ground + 34}" fill="${ink.concreteLight}" ${line}/>
    <rect x="${sx - 38}" y="${ground - 34}" width="76" height="${roomTop - ground + 36}" fill="${ink.night}"/>
    <path d="M${sx - 26} ${ground - 30} V${roomTop} M${sx + 26} ${ground - 30} V${roomTop}" stroke="${ink.steelDark}" stroke-width="3"/>
    <g clip-path="url(#shaftClip)"><g class="lift">
      <path d="M${sx} ${ground - 120} V${ground + 72}" stroke="${ink.steel}" stroke-width="2"/>
      <rect x="${sx - 21}" y="${ground + 66}" width="42" height="32" fill="${ink.moss}" ${line}/>
      <path d="M${sx - 21} ${ground + 77} H${sx + 21}" stroke="${ink.night}" stroke-width="2"/>
      <circle cx="${sx}" cy="${ground + 84}" r="8" fill="${ink.alert}" ${line}/>
    </g></g>
    <path d="M${sx - 72} ${ground - 34} H${sx + 72} L${sx + 58} ${ground - 58} H${sx - 58} Z" fill="url(#hazard)" stroke="${ink.night}" stroke-width="3"/>
    <circle cx="${sx}" cy="${ground - 80}" r="22" fill="url(#rotorMetal)" stroke="${ink.night}" stroke-width="3"/>
    ${blindEye(sx, ground - 83, 0.75, ink.night)}`;

  const css = `${baseCss}
  .wave{animation:wave 1.8s ease-in-out infinite}.w2{animation-delay:.35s}
  @keyframes wave{50%{opacity:.2}}
  .radar{transform-box:view-box;transform-origin:123px 66px;animation:sweep 4s linear infinite}
  @keyframes sweep{to{transform:rotate(360deg)}}
  .blip{animation:wave 2s ease-in-out infinite}
  .lift{animation:lift 7s ease-in-out infinite}
  @keyframes lift{0%,15%{transform:none}50%,62%{transform:translateY(-72px)}100%{transform:none}}
  .lens{animation:lens 5s ease-in-out infinite}
  @keyframes lens{50%{transform:translateX(-46px)}}
  .lampk{animation:wave 1.6s steps(2) infinite}.l1{animation-delay:.4s}.l2{animation-delay:.8s}.l3{animation-delay:1.2s}
  .scope{stroke-dasharray:90;animation:scope 2.6s linear infinite}
  @keyframes scope{0%{stroke-dashoffset:90}60%,100%{stroke-dashoffset:0}}
  .beam{transform-box:view-box;animation:beam 9s ease-in-out infinite}
  @keyframes beam{50%{transform:rotate(9deg)}}`;

  return tidy(`${svgOpen(w, h, a.title, a.desc)}
  <style>${css}</style>
  <defs>${hazard}${grain}
    <clipPath id="shaftClip"><rect x="399" y="${ground - 34}" width="76" height="${roomTop - ground + 34}"/></clipPath>
    <clipPath id="frame"><rect width="${w}" height="${h}" rx="10"/></clipPath>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B0F0B"/><stop offset="0.6" stop-color="#5A1E12"/><stop offset="1" stop-color="#C4532B"/></linearGradient>
    <linearGradient id="soil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B2F1C"/><stop offset="1" stop-color="#1C1710"/></linearGradient>
    <radialGradient id="roomLight" cx="0.5" cy="0.05" r="0.75"><stop offset="0" stop-color="#8A8A5A"/><stop offset="0.55" stop-color="${ink.concreteLight}"/><stop offset="1" stop-color="${ink.concrete}"/></radialGradient>
    <linearGradient id="rotorMetal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6D7263"/><stop offset="0.4" stop-color="#D3D6C8"/><stop offset="1" stop-color="#5A5F50"/></linearGradient>
    <linearGradient id="beamLight" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${ink.bone}" stop-opacity="0.28"/><stop offset="1" stop-color="${ink.bone}" stop-opacity="0"/></linearGradient>
  </defs>
  <g clip-path="url(#frame)">
    <rect width="${w}" height="${ground + 10}" fill="url(#sky)"/>
    <g fill="${ink.bone}" opacity="0.5">${stars}</g>
    <path class="beam" style="transform-origin:20px ${ground}px" d="M20 ${ground} L-40 80 H120 Z" fill="url(#beamLight)"/>
    <path class="beam" style="transform-origin:560px ${ground}px;animation-delay:-4s" d="M548 ${ground} L470 90 H590 Z" fill="url(#beamLight)"/>
    <path d="M0 ${ground} L0 318 L70 290 L160 322 L260 286 L350 318 L520 280 L640 320 L760 292 L880 322 L1010 284 L1120 312 V${ground} Z" fill="#2A120C" opacity="0.75"/>
    <rect y="${ground}" width="${w}" height="${h - ground}" fill="url(#soil)"/>
    <g fill="#6A5634" opacity="0.5">${stones}</g>
    <path d="M0 ${ground} H${w}" stroke="${ink.night}" stroke-width="7"/>
    <path d="${times(56, (i) => `M${i * 20 + 4} ${ground - 3} l3 -${5 + ((i * 7) % 6)} l3 ${5 + ((i * 7) % 6)}`).join(" ")}" stroke="${ink.night}" stroke-width="2.4" fill="none"/>
    <rect x="16" y="${roomTop - 24}" width="${w - 32}" height="${h - roomTop + 6}" rx="6" fill="#6B705C" stroke="${ink.night}" stroke-width="4"/>
    <rect width="${w}" height="${h}" filter="url(#grain)" opacity="0.1"/>
    <rect width="${w}" height="92" fill="${ink.night}"/>
    <rect y="92" width="${w}" height="7" fill="url(#hazard)"/>
  </g>
  ${text(32, 62, a.title, "st", 43, ink.bone, 'letter-spacing="0.2"')}
  ${text(w - 32, 56, a.sheet, "mn", 14, ink.brass, 'text-anchor="end"')}
  ${text(32, 130, a.surface, "mn", 14, "#FF9A7A", 'letter-spacing="0.6"')}
  ${installations}
  ${surfacePlates}
  ${shaft}
  ${text(32, ground + 58, a.bunker, "mn", 14, ink.go, 'letter-spacing="0.6"')}
  ${text(sx + 74, ground + 58, a.door, "mn", 14, ink.brass, 'letter-spacing="0.6"')}
  ${roomSvg}
</svg>`);
}
