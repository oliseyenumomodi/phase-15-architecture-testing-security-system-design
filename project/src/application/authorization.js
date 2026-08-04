import { ForbiddenError } from "../domain/errors.js";

export function requirePermission(actor, permission) {
  if (!actor || typeof actor.customerId !== "string") {
    throw new ForbiddenError();
  }
  const permissions = new Set(actor.permissions ?? []);
  if (!permissions.has(permission)) {
    throw new ForbiddenError();
  }
}

export function requireOwnership(actor, customerId) {
  if (!actor || actor.customerId !== customerId) {
    throw new ForbiddenError();
  }
}
