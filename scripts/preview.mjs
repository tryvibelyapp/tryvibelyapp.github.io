// Serves the built site in out/ the way GitHub Pages does, so search (which only
// exists after `yarn build`) and the finished pages can be checked locally:
// `yarn build`, then `yarn preview` (port 3001, or the one given).
//
// Like Pages: /handbook/effects/glow serves glow.html, a folder serves its
// index.html, and anything else is the 404 page.

import { createReadStream, statSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";

const root = path.resolve("out");
const port = Number(process.argv[2] ?? 3001);

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".avif": "image/avif",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".wasm": "application/wasm",
  ".woff2": "font/woff2",
};

function isFile(file) {
  try {
    return statSync(file).isFile();
  } catch {
    return false;
  }
}

function resolve(urlPath) {
  const clean = path.normalize(decodeURIComponent(urlPath)).replace(/^(\.\.[/\\])+/, "");
  const base = path.join(root, clean);
  if (!base.startsWith(root)) return null;
  for (const file of [base, `${base}.html`, path.join(base, "index.html")]) {
    if (isFile(file)) return file;
  }
  return null;
}

createServer((req, res) => {
  const urlPath = new URL(req.url ?? "/", "http://localhost").pathname;
  const file = resolve(urlPath);
  const served = file ?? path.join(root, "404.html");
  res.writeHead(file ? 200 : 404, {
    "Content-Type": types[path.extname(served)] ?? "application/octet-stream",
  });
  createReadStream(served).pipe(res);
}).listen(port, () => {
  console.log(`Serving out/ on http://localhost:${port}`);
});
