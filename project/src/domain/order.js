import { ValidationError } from "./errors.js";

const SKU_PATTERN = /^SKU-[0-9]{3}$/;
const CUSTOMER_PATTERN = /^CUST-[0-9]{3}$/;
const ORDER_PATTERN = /^ORD-[0-9]{6}$/;

function requirePattern(value, pattern, field) {
  if (typeof value !== "string" || !pattern.test(value)) {
    throw new ValidationError(`${field} has an invalid format.`);
  }
  return value;
}

export function parseQuantity(value) {
  if (!Number.isInteger(value) || value < 1 || value > 100) {
    throw new ValidationError("quantity must be an integer from 1 to 100.");
  }
  return value;
}

export function createOrderEntity({
  id,
  customerId,
  sku,
  quantity,
  createdAt,
  notificationPending = false,
}) {
  const entity = Object.freeze({
    id: requirePattern(id, ORDER_PATTERN, "id"),
    customerId: requirePattern(customerId, CUSTOMER_PATTERN, "customerId"),
    sku: requirePattern(sku, SKU_PATTERN, "sku"),
    quantity: parseQuantity(quantity),
    status: "created",
    createdAt: String(createdAt),
    notificationPending: Boolean(notificationPending),
  });
  return entity;
}

export function parseCreateOrderCommand(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new ValidationError("Request body must be an object.");
  }
  const allowed = new Set(["sku", "quantity"]);
  for (const key of Object.keys(input)) {
    if (!allowed.has(key)) {
      throw new ValidationError(`Unexpected field: ${key}`);
    }
  }
  return Object.freeze({
    sku: requirePattern(input.sku, SKU_PATTERN, "sku"),
    quantity: parseQuantity(input.quantity),
  });
}
