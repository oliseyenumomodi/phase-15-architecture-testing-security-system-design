import { CreateOrder } from "./application/create-order.js";
import { GetOrder } from "./application/get-order.js";
import { InMemoryIdempotencyStore } from "./infrastructure/in-memory-idempotency-store.js";
import { InMemoryInventory } from "./infrastructure/in-memory-inventory.js";
import { InMemoryOrderRepository } from "./infrastructure/in-memory-order-repository.js";
import { RecordingAudit } from "./infrastructure/recording-audit.js";
import { RecordingNotifier } from "./infrastructure/recording-notifier.js";
import { SequentialIdFactory } from "./infrastructure/sequential-id-factory.js";
import { FixedClock, SystemClock } from "./infrastructure/system-clock.js";
import { TraceFactory } from "./infrastructure/trace-factory.js";
import { CircuitBreaker } from "./resilience/circuit-breaker.js";
import { CircuitBreakingNotifier } from "./resilience/circuit-breaking-notifier.js";
import { createRouter } from "./http/router.js";
import { createHttpServer } from "./http/server.js";

export function createRuntime({
  stock = { "SKU-100": 10_000, "SKU-200": 5_000 },
  failNotifications = false,
  fixedTime = null,
} = {}) {
  const orders = new InMemoryOrderRepository();
  const inventory = new InMemoryInventory(stock);
  const audit = new RecordingAudit();
  const rawNotifier = new RecordingNotifier({ fail: failNotifications });
  const breaker = new CircuitBreaker({
    action: (order) => rawNotifier.sendOrderCreated(order),
    failureThreshold: 2,
    resetAfterMs: 1000,
  });
  const notifier = new CircuitBreakingNotifier(breaker);
  const createOrder = new CreateOrder({
    orders,
    inventory,
    notifier,
    clock: fixedTime ? new FixedClock(fixedTime) : new SystemClock(),
    idFactory: new SequentialIdFactory(),
    idempotency: new InMemoryIdempotencyStore(),
    audit,
  });
  const getOrder = new GetOrder({ orders, audit });
  const router = createRouter({
    createOrder,
    getOrder,
    traceFactory: new TraceFactory(),
  });
  return {
    orders,
    inventory,
    audit,
    rawNotifier,
    breaker,
    router,
    server: createHttpServer(router),
  };
}
