import { copyFile, access } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const serverDir = path.join(rootDir, "dist", "server");
const indexEntry = path.join(serverDir, "index.js");
const previewEntry = path.join(serverDir, "server.js");

try {
  await access(indexEntry);
  await copyFile(indexEntry, previewEntry);
} catch {
  // Ignore missing build output so `vite preview` can report the real issue.
}
