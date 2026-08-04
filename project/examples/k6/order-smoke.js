import http from "k6/http";
import { check } from "k6";

export const options = {
  vus: 10,
  duration: "20s",
  thresholds: {
    http_req_failed: ["rate<0.01"],
    http_req_duration: ["p(95)<250"]
  }
};

export default function () {
  const key = `REQ-K6-${__VU}-${__ITER}`;
  const response = http.post(
    `${__ENV.BASE_URL}/orders`,
    JSON.stringify({ sku: "SKU-100", quantity: 1 }),
    {
      headers: {
        "Content-Type": "application/json",
        "x-customer-id": "CUST-001",
        "x-permissions": "orders:create,orders:read",
        "idempotency-key": key
      }
    }
  );
  check(response, { "created": (r) => r.status === 201 });
}
