import { createHash } from "node:crypto";
import { readFile, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";

async function filesUnder(directory) {
  const result = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) result.push(...await filesUnder(full));
    else result.push(full);
  }
  return result;
}

const files = (await filesUnder("."))
  .filter((file) => !file.startsWith("runtime"))
  .filter((file) => !file.includes("release-manifest.json"))
  .filter((file) => !file.includes("node_modules"))
  .sort();

const manifest = [];
for (const file of files) {
  const data = await readFile(file);
  manifest.push({
    path: file.replaceAll("\\\\", "/"),
    bytes: (await stat(file)).size,
    sha256: createHash("sha256").update(data).digest("hex"),
  });
}
const output = {
  generatedAt: new Date().toISOString(),
  project: "Enterprise Refactoring and Quality Assurance Project",
  files: manifest,
};
await writeFile("docs/release/release-manifest.json", JSON.stringify(output, null, 2));
console.log(`Release manifest created for ${manifest.length} files.`);
