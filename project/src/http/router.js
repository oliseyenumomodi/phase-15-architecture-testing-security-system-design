import {
  DomainError,
  ForbiddenError,
  NotFoundError,
  ValidationError,
  InsufficientStockError,
} from "../domain/errors.js";
import { parseActor } from "../security/actor.js";

const ORDER_PATH = /^\/orders\/(ORD-[0-9]{6})$/;

function errorResponse(error, traceId) {
  if (error instanceof ValidationError || error instanceof TypeError) {
    return { status: 400, body: { error: "invalid_request", message: error.message, traceId } };
  }
  if (error instanceof ForbiddenError) {
    return { status: 403, body: { error: "forbidden", message: "The requested operation is not permitted.", traceId } };
  }
  if (error instanceof NotFoundError) {
    return { status: 404, body: { error: "not_found", message: "The requested resource was not found.", traceId } };
  }
  if (error instanceof InsufficientStockError) {
    return { status: 409, body: { error: "insufficient_stock", message: error.message, traceId } };
  }
  if (error instanceof DomainError) {
    return { status: 422, body: { error: error.code.toLowerCase(), message: error.message, traceId } };
  }
  return {
    status: 500,
    body: {
      error: "internal_error",
      message: "The service could not complete the request.",
      traceId,
    },
  };
}

export function createRouter({ createOrder, getOrder, traceFactory }) {
  return async function route(request) {
    const traceId = traceFactory.nextTraceId();
    try {
      if (request.method === "GET" && request.path === "/health") {
        return { status: 200, body: { status: "ok", service: "enterprise-commerce-operations", traceId } };
      }

      const actor = parseActor(request.headers ?? {});

      if (request.method === "POST" && request.path === "/orders") {
        const result = await createOrder.execute(
          request.body,
          actor,
          request.headers["idempotency-key"],
        );
        return {
          status: result.replayed ? 200 : 201,
          body: {
            id: result.order.id,
            status: result.order.status,
            createdAt: result.order.createdAt,
            notificationPending: result.order.notificationPending,
            replayed: result.replayed,
            traceId,
          },
        };
      }

      const match = ORDER_PATH.exec(request.path);
      if (request.method === "GET" && match) {
        const order = getOrder.execute(match[1], actor);
        return {
          status: 200,
          body: {
            id: order.id,
            customerId: order.customerId,
            sku: order.sku,
            quantity: order.quantity,
            status: order.status,
            createdAt: order.createdAt,
            notificationPending: order.notificationPending,
            traceId,
          },
        };
      }

      return { status: 404, body: { error: "not_found", message: "Route not found.", traceId } };
    } catch (error) {
      return errorResponse(error, traceId);
    }
  };
}
