export class DomainError extends Error {
  constructor(code, message) {
    super(message);
    this.name = "DomainError";
    this.code = code;
  }
}

export class ValidationError extends DomainError {
  constructor(message) {
    super("VALIDATION_ERROR", message);
    this.name = "ValidationError";
  }
}

export class InsufficientStockError extends DomainError {
  constructor(sku, requested, available) {
    super(
      "INSUFFICIENT_STOCK",
      `Cannot reserve ${requested} units of ${sku}; ${available} available.`,
    );
    this.name = "InsufficientStockError";
  }
}

export class ForbiddenError extends DomainError {
  constructor(message = "The requested operation is not permitted.") {
    super("FORBIDDEN", message);
    this.name = "ForbiddenError";
  }
}

export class NotFoundError extends DomainError {
  constructor(message = "The requested resource was not found.") {
    super("NOT_FOUND", message);
    this.name = "NotFoundError";
  }
}
