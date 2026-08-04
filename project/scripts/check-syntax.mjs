import { readdir } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import path from "node:path";

async function filesUnder(directory) {
  const result = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) result.push(...await filesUnder(full));
    else if (entry.name.endsWith(".js") || entry.name.endsWith(".mjs")) result.push(full);
  }
  return result;
}

const files = [
  ...await filesUnder("src"),
  ...await filesUnder("tests"),
  ...await filesUnder("scripts"),
];
const failures = [];
for (const file of files) {
  const result = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
  if (result.status !== 0) failures.push({ file, stderr: result.stderr });
}
if (failures.length > 0) {
  console.error(JSON.stringify(failures, null, 2));
  process.exit(1);
}
console.log(`Syntax check passed for ${files.length} files.`);
