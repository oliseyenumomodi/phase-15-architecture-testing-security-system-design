import { createRuntime } from "./composition.js";

const port = Number(process.env.PORT ?? 3000);
const runtime = createRuntime();
runtime.server.listen(port, "127.0.0.1", () => {
  console.log(`Enterprise Commerce Operations listening on http://127.0.0.1:${port}`);
});
