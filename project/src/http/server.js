import http from "node:http";

async function readJson(request, limit = 32_000) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > limit) {
      throw new TypeError("Request body is too large.");
    }
    chunks.push(chunk);
  }
  if (chunks.length === 0) return {};
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

export function createHttpServer(router) {
  return http.createServer(async (request, response) => {
    const headers = Object.fromEntries(
      Object.entries(request.headers).map(([key, value]) => [key, Array.isArray(value) ? value[0] : value]),
    );
    let body = {};
    try {
      if (request.method === "POST" || request.method === "PUT" || request.method === "PATCH") {
        body = await readJson(request);
      }
      const result = await router({
        method: request.method,
        path: new URL(request.url, "http://localhost").pathname,
        headers,
        body,
      });
      response.writeHead(result.status, {
        "content-type": "application/json; charset=utf-8",
        "x-content-type-options": "nosniff",
        "cache-control": "no-store",
      });
      response.end(JSON.stringify(result.body));
    } catch {
      response.writeHead(400, { "content-type": "application/json; charset=utf-8" });
      response.end(JSON.stringify({
        error: "invalid_request",
        message: "Request body must contain valid JSON.",
      }));
    }
  });
}
