import test from "node:test";
import assert from "node:assert/strict";
import { checkBoundaries } from "../../scripts/check-boundaries.mjs";

test("source dependencies respect the architecture rules", async () => {
  const report = await checkBoundaries();
  assert.deepEqual(report.violations, []);
});
