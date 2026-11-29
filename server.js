// Local dev server. Mirrors what Vercel/Netlify/GitHub Pages do for static sites:
// existing file -> 200, anything else -> 404.html with a real 404 status.
const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const PORT = process.env.PORT || 3000;
const PUBLIC = new Set(["/", "/index.html"]);
const TYPES = { ".html": "text/html; charset=utf-8" };

http
  .createServer((req, res) => {
    const url = new URL(req.url, "http://localhost").pathname;
    const send = (status, file) => {
      fs.readFile(path.join(ROOT, file), (err, data) => {
        if (err) {
          res.writeHead(500).end("server error");
          return;
        }
        res.writeHead(status, {
          "Content-Type": TYPES[".html"],
          "Cache-Control": "no-cache",
        });
        res.end(req.method === "HEAD" ? undefined : data);
      });
    };
    if (PUBLIC.has(url)) return send(200, "index.html");
    return send(404, "404.html");
  })
  .listen(PORT, () => console.log(`http://localhost:${PORT}`));
