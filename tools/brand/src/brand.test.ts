// Regras do kit visual que uma pessoa esqueceria de conferir à mão.
import assert from "node:assert/strict";
import { test } from "node:test";
import { architecture } from "./architecture.ts";
import { banner } from "./banner.ts";
import { copy } from "./copy.ts";
import { flow } from "./flow.ts";

for (const [locale, c] of Object.entries(copy)) {
  const visuals = {
    banner: banner(c.banner),
    flow: flow(c.flow),
    architecture: architecture(c.arch),
  };

  for (const [name, svg] of Object.entries(visuals)) {
    test(`${locale} ${name}: no text below 13 units`, () => {
      const sizes = [...svg.matchAll(/font-size="([\d.]+)"/g)].map((m) =>
        Number(m[1]),
      );
      assert.ok(sizes.length > 0);
      assert.ok(Math.min(...sizes) >= 13);
    });

    test(`${locale} ${name}: motion can be turned off`, () => {
      assert.match(svg, /prefers-reduced-motion: reduce/);
    });

    test(`${locale} ${name}: works without scripts or external files`, () => {
      assert.doesNotMatch(svg, /<script|href=|url\(http/);
    });
  }

  test(`${locale}: every character exists in the embedded fonts`, () => {
    const outside = JSON.stringify(c).match(/[^\u0020-\u007e\u00a0-\u00ff–]/g);
    assert.equal(outside, null);
  });
}
