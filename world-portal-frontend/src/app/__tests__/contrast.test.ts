import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

/**
 * Since 8 Dec 2026 the theme's colours come from Joshua Miller's WorldStreet
 * design system (worldstreet/styles, imported by globals.css). Its tokens are
 * measured for WCAG AA in both themes by the design system itself, so this file
 * no longer recomputes contrast from hex values (the old gate is in git
 * history). What it guards now is the bridge: E-Embassy's own text and status
 * tokens must keep pointing at the design system's, never at a raw colour.
 */

const css = readFileSync(join(process.cwd(), "src/app/globals.css"), "utf8");

function block(selector: string) {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`No ${selector} block in globals.css`);
  const body = css.slice(start, css.indexOf("\n}", start));
  const tokens: Record<string, string> = {};
  for (const [, name, value] of body.matchAll(/--([\w-]+):\s*([^;]+);/g)) {
    tokens[name] = value.trim();
  }
  return tokens;
}

const root = block(":root");
const STATUSES = ["success", "warning", "destructive", "info"] as const;

describe("theme tokens", () => {
  it.each([
    "primary",
    "primary-foreground",
    "primary-button",
    "primary-button-foreground",
    "field",
    "field-focus",
    ...STATUSES.flatMap((status) => [`${status}-text`, `${status}-wash`]),
  ])("--%s points at a design system token", (name) => {
    expect(root[name]).toMatch(/^var\(--ws-[\w-]+\)$/);
  });

  it("leaves the shadcn names to the design system", () => {
    for (const name of [
      "background",
      "foreground",
      "card",
      "muted-foreground",
      "border",
    ]) {
      expect(root[name]).toBeUndefined();
    }
  });
});
