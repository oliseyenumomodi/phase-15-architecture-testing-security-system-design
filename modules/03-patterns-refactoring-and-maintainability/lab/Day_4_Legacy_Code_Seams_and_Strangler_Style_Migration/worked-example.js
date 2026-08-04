route.createOrder = featureFlags.newOrderFlow
  ? newCreateOrderHandler
  : legacyCreateOrderHandler;

// During controlled shadow mode:
const legacyResult = legacy.calculate(command);
const candidateResult = candidate.calculate(command);
comparisonLog.write(diff(legacyResult, candidateResult));
