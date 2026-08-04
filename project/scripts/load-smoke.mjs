import { writeFile, mkdir } from "node:fs/promises";
import { performance } from "node:perf_hooks";

import { createRuntime } from "../src/composition.js";

const runtime = createRuntime({
  stock: { "SKU-100": 50_000 },
});
await new Promise((resolve) => runtime.server.listen(0, "127.0.0.1", resolve));
const address = runtime.server.address();
const baseUrl = `http://127.0.0.1:${address.port}`;

const requestCount = 120;
const concurrency = 12;
const latencies = [];
let errors = 0;
let next = 0;

async function worker(workerId) {
  while (true) {
    const index = next++;
    if (index >= requestCount) return;
    const started = performance.now();
    try {
      const response = await fetch(`${baseUrl}/orders`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-customer-id": "CUST-001",
          "x-permissions": "orders:create,orders:read",
          "idempotency-key": `REQ-LOAD-${workerId}-${index}`,
        },
        body: JSON.stringify({ sku: "SKU-100", quantity: 1 }),
      });
      if (response.status !== 201) errors += 1;
      await response.arrayBuffer();
    } catch {
      errors += 1;
    } finally {
      latencies.push(performance.now() - started);
    }
  }
}

await Promise.all(Array.from({ length: concurrency }, (_, i) => worker(i + 1)));
await new Promise((resolve) => runtime.server.close(resolve));

latencies.sort((a, b) => a - b);
const percentile = (p) => latencies[Math.min(latencies.length - 1, Math.floor(latencies.length * p))];
const report = {
  generatedAt: new Date().toISOString(),
  scope: "Local smoke test, not a production capacity test.",
  requests: requestCount,
  concurrency,
  errors,
  latencyMs: {
    min: Number(latencies[0].toFixed(2)),
    p50: Number(percentile(0.50).toFixed(2)),
    p95: Number(percentile(0.95).toFixed(2)),
    max: Number(latencies.at(-1).toFixed(2)),
  },
  pass: errors === 0 && percentile(0.95) < 250,
};
await mkdir("docs/release", { recursive: true });
await writeFile("docs/release/load-smoke-report.json", JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
if (!report.pass) process.exit(1);
