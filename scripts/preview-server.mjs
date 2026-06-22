import fs from "node:fs/promises";
import http from "node:http";
import path from "node:path";

const root = process.cwd();
const port = Number(process.env.PORT || 4173);

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".jsx": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".mp4": "video/mp4",
  ".mov": "video/quicktime",
  ".svg": "image/svg+xml",
};

const cdnRewrites = [
  [/from\s+["']react["']/g, 'from "https://esm.sh/react@18.3.1"'],
  [/from\s+["']react-dom\/client["']/g, 'from "https://esm.sh/react-dom@18.3.1/client"'],
  [
    /from\s+["']lucide-react["']/g,
    'from "https://esm.sh/lucide-react@0.468.0?deps=react@18.3.1"',
  ],
];

function safePath(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0]);
  const clean = decoded === "/" ? "/index.html" : decoded;
  const basePath = clean.startsWith("/assets/")
    ? path.join("public", clean.slice(1))
    : `.${clean}`;
  const resolved = path.resolve(root, basePath);
  return resolved.startsWith(root) ? resolved : path.join(root, "index.html");
}

const server = http.createServer(async (request, response) => {
  try {
    const filePath = safePath(request.url || "/");
    const ext = path.extname(filePath);
    const stat = await fs.stat(filePath);

    if (request.headers.range && (ext === ".mp4" || ext === ".mov")) {
      const [startRaw, endRaw] = request.headers.range.replace(/bytes=/, "").split("-");
      const start = Number(startRaw);
      const end = endRaw ? Number(endRaw) : stat.size - 1;
      const chunkSize = end - start + 1;
      const file = await fs.open(filePath, "r");
      const buffer = Buffer.alloc(chunkSize);

      await file.read(buffer, 0, chunkSize, start);
      await file.close();

      response.writeHead(206, {
        "Content-Range": `bytes ${start}-${end}/${stat.size}`,
        "Accept-Ranges": "bytes",
        "Content-Length": chunkSize,
        "Content-Type": types[ext] || "application/octet-stream",
      });
      response.end(buffer);
      return;
    }

    let body = await fs.readFile(filePath);

    if (ext === ".js" || ext === ".jsx" || ext === ".mjs") {
      let text = body.toString("utf8");
      for (const [pattern, replacement] of cdnRewrites) {
        text = text.replace(pattern, replacement);
      }
      body = Buffer.from(text);
    }

    response.writeHead(200, {
      "Content-Type": types[ext] || "application/octet-stream",
      "Content-Length": body.length,
      "Accept-Ranges": ext === ".mp4" || ext === ".mov" ? "bytes" : "none",
      "Cache-Control": "no-store",
    });
    response.end(body);
  } catch {
    const index = await fs.readFile(path.join(root, "index.html"));
    response.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
    });
    response.end(index);
  }
});

server.listen(port, () => {
  console.log(`Static preview running at http://localhost:${port}`);
});
