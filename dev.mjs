#!/usr/bin/env node
/* Development server: builds the pages and compiles Tailwind once, repeats both whenever
   src/ changes, and serves the site at http://127.0.0.1:<port>/   (run with `npm run dev`) */

import { execFile } from "node:child_process";
import { readFile, stat } from "node:fs/promises";
import { watch } from "node:fs";
import { promisify } from "node:util";
import http from "node:http";
import net from "node:net";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "./build.mjs";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const START_PORT = Number(process.env.PORT || 4173);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".bib": "text/plain; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/plain; charset=utf-8",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};

async function freePort(start) {
  for (let port = start; port < start + 30; port++) {
    const free = await new Promise((resolve) => {
      const probe = net.createServer();
      probe.once("error", () => resolve(false));
      probe.listen(port, "127.0.0.1", () => probe.close(() => resolve(true)));
    });
    if (free) return port;
  }
  throw new Error(`No free port between ${start} and ${start + 29}`);
}

const PRIVATE = /[\\/](?:node_modules|\.zcode|\.git)[\\/]|[\\/]src[\\/]|[\\/](?:build|dev)\.mjs$|[\\/]package(?:-lock)?\.json$/;

async function serve(request, response) {
  let pathname;
  try {
    pathname = decodeURIComponent((request.url || "/").split("?")[0]);
  } catch {
    pathname = "/";
  }
  if (pathname.endsWith("/")) pathname += "index.html";
  const file = path.normalize(path.join(ROOT, pathname));
  if (!file.startsWith(ROOT) || PRIVATE.test(file)) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }
  try {
    if (!(await stat(file)).isFile()) throw new Error("not a file");
    const body = await readFile(file);
    response.writeHead(200, {
      "Content-Type": MIME[path.extname(file).toLowerCase()] || "application/octet-stream",
      "Cache-Control": "no-store",
    });
    response.end(body);
  } catch {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end(`Not found: ${pathname}`);
  }
}

const run = promisify(execFile);

/** Compile src/site.css to assets/css/site.css (about 100 ms). */
export async function compileCss() {
  await run(
    process.execPath,
    [path.join(ROOT, "node_modules", "@tailwindcss", "cli", "dist", "index.mjs"), "-i", "src/site.css", "-o", "assets/css/site.css"],
    { cwd: ROOT }
  );
}

async function rebuild() {
  try {
    await build();
    await compileCss();
  } catch (error) {
    console.error("Build failed: " + (error.stderr ? String(error.stderr).replace(/\u001b\[[0-9;]*m/g, "") : error.message));
  }
}

async function main() {
  await rebuild();

  // Rebuild when sources change.
  let timer = null;
  const schedule = () => {
    clearTimeout(timer);
    timer = setTimeout(rebuild, 250);
  };
  for (const folder of ["src", "assets/js"]) {
    try {
      watch(path.join(ROOT, folder), { recursive: true }, schedule);
    } catch (error) {
      console.warn(`! Not watching ${folder}: ${error.message}`);
    }
  }

  const port = await freePort(START_PORT);
  http.createServer(serve).listen(port, "127.0.0.1", () => {
    console.log(`Serving the site at http://127.0.0.1:${port}/  (Ctrl+C to stop)`);
  });
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
