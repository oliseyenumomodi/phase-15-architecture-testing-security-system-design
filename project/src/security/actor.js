import { ForbiddenError } from "../domain/errors.js";

const CUSTOMER_PATTERN = /^CUST-[0-9]{3}$/;
const ALLOWED_PERMISSIONS = new Set(["orders:create", "orders:read"]);

export function parseActor(headers) {
  const customerId = headers["x-customer-id"];
  const permissionHeader = headers["x-permissions"] ?? "";
  const permissions = String(permissionHeader)
    .split(",")
    .map((item) => item.trim())
    .filter((item) => ALLOWED_PERMISSIONS.has(item));

  if (typeof customerId !== "string" || !CUSTOMER_PATTERN.test(customerId)) {
    throw new ForbiddenError();
  }
  return Object.freeze({ customerId, permissions });
}
