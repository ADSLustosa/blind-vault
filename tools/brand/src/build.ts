// Gera os visuais do README em assets/. Uso: npm run brand (na raiz).
// O Node 26 executa este TypeScript direto, sem compilar.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { architecture } from "./architecture.ts";
import { banner } from "./banner.ts";
import { copy } from "./copy.ts";
import { flow } from "./flow.ts";

const outDir = join(dirname(fileURLToPath(import.meta.url)), "../../../assets");

mkdirSync(outDir, { recursive: true });
for (const [locale, c] of Object.entries(copy)) {
  const suffix = locale === "en" ? "" : `.${locale}`;
  const files = {
    [`banner${suffix}.svg`]: banner(c.banner),
    [`how-it-works${suffix}.svg`]: flow(c.flow),
    [`architecture${suffix}.svg`]: architecture(c.arch),
  };
  for (const [name, svg] of Object.entries(files)) {
    writeFileSync(join(outDir, name), svg);
    console.log(`assets/${name}`);
  }
}
