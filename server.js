import http from "http";
import fs from "fs";
import path from "path";
import url from "url";

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));

// Folder utama proyek kamu
const baseDir = path.join(__dirname);

// Buat server
const server = http.createServer((req, res) => {
  let requestPath = decodeURIComponent(req.url);

  // Kalau user buka root, arahkan ke index.html
  let filePath =
    requestPath === "/" ? path.join(baseDir, "index.html") : path.join(baseDir, requestPath);

  // Cegah akses ke luar folder proyek
  if (!filePath.startsWith(baseDir)) {
    res.writeHead(403);
    res.end("Access denied");
    return;
  }

  // Tentukan ekstensi file
  const extname = path.extname(filePath);
  let contentType = "text/html";

  switch (extname) {
    case ".js":
      contentType = "application/javascript";
      break;
    case ".css":
      contentType = "text/css";
      break;
    case ".png":
      contentType = "image/png";
      break;
    case ".jpg":
    case ".jpeg":
      contentType = "image/jpeg";
      break;
    case ".ico":
      contentType = "image/x-icon";
      break;
    case ".woff":
      contentType = "font/woff";
      break;
    case ".woff2":
      contentType = "font/woff2";
      break;
  }

  // Baca file dan kirim
  fs.readFile(filePath, (err, content) => {
    if (err) {
      console.error("❌ Error loading file:", err.message);
      res.writeHead(404, { "Content-Type": "text/html" });
      res.end(`<h1>404 File Not Found</h1><p>${requestPath}</p>`);
      return;
    }

    res.writeHead(200, { "Content-Type": contentType });
    res.end(content);
  });
});

const PORT = 5173;
server.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
