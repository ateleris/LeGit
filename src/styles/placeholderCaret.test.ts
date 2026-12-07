import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

// A click beside an empty field lands the selection in its placeholder; dockview's
// focusable panel container takes focus, so Chromium paints a caret there.

const css = readFileSync(
  join(dirname(fileURLToPath(import.meta.url)), "global.css"),
  "utf8",
);

describe("placeholder caret", () => {
  it("keeps every placeholder unselectable", () => {
    const rule = css.match(/(?:^|\})\s*(?:\/\*[\s\S]*?\*\/\s*)*::placeholder\s*\{([^{}]*)\}/);
    expect(rule?.[1]).toMatch(/user-select:\s*none;/);
  });
});
