import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const page = await readFile(
  new URL("../app/page.tsx", import.meta.url),
  "utf8",
);
const route = await readFile(
  new URL("../app/api/datasets/route.ts", import.meta.url),
  "utf8",
);

test("ships the core explorer views", () => {
  for (const label of [
    "Overview",
    "Data table",
    "Column profile",
    "Ask DataLoom",
  ]) {
    assert.match(page, new RegExp(label));
  }
});

test("AI answers remain deterministic and explain their evidence", () => {
  assert.match(page, /const answers/);
  assert.match(page, /Analysis details/);
  assert.match(page, /Deterministic showcase/);
});

test("mock datasets API exposes portfolio-ready metadata", () => {
  assert.match(route, /commerce_revenue\.csv/);
  assert.match(route, /quality: 98\.7/);
  assert.match(route, /Response\.json/);
});
