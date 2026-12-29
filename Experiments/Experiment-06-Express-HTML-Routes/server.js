const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

const viewsDir = path.join(__dirname, "views");

function serveHtmlFile(res, fileName, statusCode = 200) {
  const filePath = path.join(viewsDir, fileName);

  fs.readFile(filePath, "utf8", (err, html) => {
    if (err) {
      console.error(`Error reading ${fileName}:`, err.message);
      return res.status(500).type("html").send("<h1>500 — Internal Server Error</h1>");
    }

    res.status(statusCode).type("html").send(html);
  });
}

// Routes
app.get("/", (req, res) => serveHtmlFile(res, "home.html"));
app.get("/about", (req, res) => serveHtmlFile(res, "about.html"));
app.get("/contact", (req, res) => serveHtmlFile(res, "contact.html"));

// 404 fallback
app.use((req, res) => serveHtmlFile(res, "404.html", 404));

app.listen(PORT, () => {
  console.log(`Express HTML server running at http://localhost:${PORT}`);
});
