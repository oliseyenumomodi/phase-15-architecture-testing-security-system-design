import test from "node:test";
import assert from "node:assert/strict";

import { CircuitBreaker } from "../../src/resilience/circuit-breaker.js";

test("circuit opens after repeated failures and later probes recovery", async () => {
  let now = 1000;
  let shouldFail = true;
  const breaker = new CircuitBreaker({
    action: async () => {
      if (shouldFail) throw new Error("down");
      return "ok";
    },
    failureThreshold: 2,
    resetAfterMs: 100,
    clock: () => now,
  });

  await assert.rejects(() => breaker.execute(), /down/);
  await assert.rejects(() => breaker.execute(), /down/);
  assert.equal(breaker.state, "open");
  await assert.rejects(() => breaker.execute(), /Circuit is open/);

  now += 101;
  shouldFail = false;
  assert.equal(await breaker.execute(), "ok");
  assert.equal(breaker.state, "closed");
});
