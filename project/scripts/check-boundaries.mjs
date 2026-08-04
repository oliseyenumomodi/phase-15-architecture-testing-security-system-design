import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE = path.join(ROOT, "src");

async function sourceFiles(directory) {
  const result = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) result.push(...await sourceFiles(full));
    else if (entry.name.endsWith(".js")) result.push(full);
  }
  return result;
}

function boundary(relative) {
  return relative.split(path.sep)[0];
}

const RULES = {
  domain: new Set(["domain"]),
  application: new Set(["application", "domain"]),
  resilience: new Set(["resilience", "domain"]),
  security: new Set(["security", "domain"]),
  infrastructure: new Set(["infrastructure", "domain", "application", "resilience"]),
  http: new Set(["http", "domain", "application", "security"]),
};

export async function checkBoundaries() {
  const violations = [];
  for (const file of await sourceFiles(SOURCE)) {
    const relative = path.relative(SOURCE, file);
    const sourceBoundary = boundary(relative);
    const allowed = RULES[sourceBoundary];
    if (!allowed) continue;
    const text = await readFile(file, "utf8");
    const imports = [...text.matchAll(/from\s+["'](\.\.\/[^"']+)["']/g)];
    for (const match of imports) {
      const resolved = path.normalize(path.join(path.dirname(relative), match[1]));
      const targetBoundary = boundary(resolved);
      if (!allowed.has(targetBoundary)) {
        violations.push({
          file: relative,
          target: resolved,
          rule: `${sourceBoundary} may not depend on ${targetBoundary}`,
        });
      }
    }
  }
  return { violations };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const report = await checkBoundaries();
  if (report.violations.length > 0) {
    console.error(JSON.stringify(report, null, 2));
    process.exit(1);
  }
  console.log("Architecture boundary check passed.");
}
