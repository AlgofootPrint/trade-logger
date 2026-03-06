const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = process.cwd();
const HOST = "127.0.0.1";
const PORT = Number(process.env.PORT || 5500);

const MIME = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "application/javascript",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml"
};

const server = http.createServer((req, res) => {
    const reqPath = req.url === "/" ? "/index.html" : req.url.split("?")[0];
    const filePath = path.join(ROOT, decodeURIComponent(reqPath));

    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("Not found");
        return;
      }

      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
      res.end(data);
    });
  });

server.listen(PORT, HOST, () => {
  console.log(`Trade Logger running on http://${HOST}:${PORT}`);
});

server.on("error", (err) => {
  console.error(`Server failed: ${err.message}`);
  process.exit(1);
});
