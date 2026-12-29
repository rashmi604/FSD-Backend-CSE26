const http = require("http");
const os = require("os");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  const { method } = req;
  const parsedUrl = new URL(req.url, `http://${req.headers.host || `localhost:${PORT}`}`);
  const pathname = parsedUrl.pathname;

  // Common custom headers applied to every response
  res.setHeader("X-Server-Name", "FSD-Custom-Header-Server/1.0");
  res.setHeader("X-Powered-By", "Node.js Built-in HTTP");

  // GET / — Plain text greeting (200)
  if (method === "GET" && pathname === "/") {
    res.writeHead(200, {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=60",
    });
    res.end("Welcome to the Node.js Static File & Custom Header Server!\nAvailable routes: GET /, GET /about, GET /info, POST /message");
    return;
  }

  // GET /about — Simple HTML page with custom headers (200)
  if (method === "GET" && pathname === "/about") {
    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-cache",
      "X-Page": "About",
    });
    res.end(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>About — Custom Header Server</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 680px; margin: 4rem auto; padding: 1.5rem; background: #f8fafc; color: #0f172a; }
    .card { background: #fff; border-radius: 12px; padding: 2rem; box-shadow: 0 4px 18px rgba(15,23,42,.08); }
    code { background: #e2e8f0; padding: 0.15rem 0.4rem; border-radius: 4px; }
  </style>
</head>
<body>
  <div class="card">
    <h1>About This Server</h1>
    <p>Served using Node.js's built-in <code>http.createServer()</code> module with custom HTTP headers and proper status codes.</p>
    <ul>
      <li><code>GET /</code> — Plain text greeting (200)</li>
      <li><code>GET /about</code> — HTML response with custom headers (200)</li>
      <li><code>GET /info</code> — JSON server &amp; request metadata (200)</li>
      <li><code>POST /message</code> — Accepts JSON message (201 Created)</li>
      <li><code>ANY /*</code> — Error message (404 Not Found)</li>
    </ul>
  </div>
</body>
</html>`);
    return;
  }

  // GET /info — Server & request metadata in JSON (200)
  if (method === "GET" && pathname === "/info") {
    res.writeHead(200, {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    });
    res.end(
      JSON.stringify(
        {
          server: {
            nodeVersion: process.version,
            platform: os.platform(),
            hostname: os.hostname(),
            uptimeSeconds: Math.round(process.uptime()),
            port: Number(PORT),
          },
          request: {
            method,
            url: req.url,
            pathname,
            headers: req.headers,
            timestamp: new Date().toISOString(),
          },
        },
        null,
        2
      )
    );
    return;
  }

  // POST /message — Demonstrates 201 Created status code
  if (method === "POST" && pathname === "/message") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      let payload = body;
      try {
        payload = body ? JSON.parse(body) : {};
      } catch {
        payload = { raw: body };
      }

      res.writeHead(201, {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
      });
      res.end(
        JSON.stringify(
          {
            message: "Resource created successfully",
            statusCode: 201,
            received: payload,
            createdAt: new Date().toISOString(),
          },
          null,
          2
        )
      );
    });
    return;
  }

  // ANY /* — 404 Not Found
  res.writeHead(404, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(
    JSON.stringify(
      {
        error: "404 Not Found",
        message: `Route '${method} ${pathname}' does not exist on this server.`,
      },
      null,
      2
    )
  );
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT} (port ${PORT})`);
});
