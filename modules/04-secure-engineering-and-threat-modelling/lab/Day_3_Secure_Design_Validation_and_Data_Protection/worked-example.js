function parseQuantity(value) {
  if (!Number.isInteger(value) || value < 1 || value > 100) {
    throw new ValidationError("quantity must be an integer from 1 to 100");
  }
  return value;
}
