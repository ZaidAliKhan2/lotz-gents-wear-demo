import { createServer } from "node:http";
import { createReadStream, statSync } from "node:fs";
import { extname, resolve, sep } from "node:path";

const root = resolve("out");
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".webp": "image/webp", ".txt": "text/plain; charset=utf-8" };

createServer((request, response) => {
  try {
    const { pathname } = new URL(request.url, "http://localhost");
    const file = resolve(root, "." + decodeURIComponent(pathname === "/" ? "/index.html" : pathname));
    if (!file.startsWith(root + sep) || !statSync(file).isFile()) throw new Error("File unavailable");
    const headers = { "Content-Type": types[extname(file)] ?? "application/octet-stream" };
    if (request.method === "HEAD") return response.writeHead(200, headers).end();
    response.writeHead(200, headers);
    createReadStream(file).pipe(response);
  } catch {
    response.writeHead(404).end();
  }
}).listen(Number(process.env.PORT ?? 4173), "127.0.0.1");
