const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  const { method, url } = req;

  if (method === "GET" && url === "/") {
    res.writeHead(200, {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Powered-By": "Node.js HTTP Module",
      "X-Course": "FSD-Workshop-I (25VA351)",
      "Cache-Control": "no-store",
    });
    res.end("Hello World");
    return;
  }

  if (method === "GET" && url === "/headers") {
    res.writeHead(200, {
      "Content-Type": "application/json",
      "X-Powered-By": "Node.js HTTP Module",
    });
    res.end(
      JSON.stringify(
        {
          message: "Hello World",
          statusCode: 200,
          method,
          url,
          requestHeaders: req.headers,
        },
        null,
        2
      )
    );
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(
    JSON.stringify({
      error: "Not Found",
      message: `Route ${method} ${url} does not exist`,
    })
  );
});

server.listen(PORT, () => {
  console.log(`HTTP Server running at http://localhost:${PORT}`);
});
