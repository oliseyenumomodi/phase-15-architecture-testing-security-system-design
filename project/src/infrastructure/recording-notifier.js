export class RecordingNotifier {
  constructor({ fail = false, delayMs = 0 } = {}) {
    this.fail = fail;
    this.delayMs = delayMs;
    this.messages = [];
  }

  async sendOrderCreated(order) {
    if (this.delayMs > 0) {
      await new Promise((resolve) => setTimeout(resolve, this.delayMs));
    }
    if (this.fail) {
      throw new Error("Notification provider unavailable.");
    }
    this.messages.push({ type: "order-created", orderId: order.id });
  }
}
