const http = require("http");

const PORT = process.env.PORT || 3001;

let nextId = 3;
let items = [
  { id: 1, name: "Notebook", category: "Stationery" },
  { id: 2, name: "Pen", category: "Stationery" },
];

function sendJSON(res, statusCode, payload) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(payload, null, 2));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const { method } = req;
  const urlPath = new URL(req.url, `http://localhost:${PORT}`).pathname;

  try {
    // GET /items
    if (method === "GET" && urlPath === "/items") {
      return sendJSON(res, 200, items);
    }

    // POST /items
    if (method === "POST" && urlPath === "/items") {
      const body = await readBody(req);
      if (!body.name) {
        return sendJSON(res, 400, { message: "Field 'name' is required" });
      }
      const newItem = {
        id: nextId++,
        name: String(body.name).trim(),
        category: body.category ? String(body.category).trim() : "General",
      };
      items.push(newItem);
      return sendJSON(res, 201, { message: "Item created", item: newItem });
    }

    // Match /items/:id
    const match = urlPath.match(/^\/items\/(\d+)$/);
    if (match) {
      const id = Number(match[1]);
      const index = items.findIndex((i) => i.id === id);

      if (method === "GET") {
        if (index === -1) return sendJSON(res, 404, { message: "Item not found" });
        return sendJSON(res, 200, items[index]);
      }

      if (method === "PUT") {
        if (index === -1) return sendJSON(res, 404, { message: "Item not found" });
        const body = await readBody(req);
        if (body.name !== undefined) items[index].name = String(body.name).trim();
        if (body.category !== undefined) items[index].category = String(body.category).trim();
        return sendJSON(res, 200, { message: "Item updated", item: items[index] });
      }

      if (method === "DELETE") {
        if (index === -1) return sendJSON(res, 404, { message: "Item not found" });
        const [deleted] = items.splice(index, 1);
        return sendJSON(res, 200, { message: "Item deleted", item: deleted });
      }
    }

    return sendJSON(res, 404, { message: `Route ${method} ${urlPath} not found` });
  } catch (err) {
    return sendJSON(res, 400, { message: err.message });
  }
});

server.listen(PORT, () => {
  console.log(`Pure Node HTTP CRUD server running at http://localhost:${PORT}`);
});
