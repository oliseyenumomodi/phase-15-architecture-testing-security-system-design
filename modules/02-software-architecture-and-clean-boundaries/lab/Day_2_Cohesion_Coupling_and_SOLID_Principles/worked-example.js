// Weak: HTTP, persistence and business policy mixed together.
async function createOrder(req, db, email) { ... }

// Stronger boundaries:
class CreateOrder {
  constructor(orderRepository, inventory, notifier, clock) { ... }
  execute(command, actor) { ... }
}
