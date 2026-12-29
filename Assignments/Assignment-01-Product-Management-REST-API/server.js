const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

let nextId = 6;
let products = [
  { id: 1, name: "Laptop Pro 14", category: "Electronics", price: 65000, quantity: 10 },
  { id: 2, name: "Wireless Mouse", category: "Electronics", price: 1200, quantity: 35 },
  { id: 3, name: "Running Shoes", category: "Fashion", price: 2800, quantity: 20 },
  { id: 4, name: "Denim Jacket", category: "Fashion", price: 3200, quantity: 14 },
  { id: 5, name: "Clean Code Book", category: "Books", price: 650, quantity: 25 },
];

// Home info route
app.get("/", (req, res) => {
  res.json({
    message: "Assignment 1 — Product Management REST API",
    routes: [
      "GET    /products",
      "GET    /products/:id",
      "POST   /products",
      "PUT    /products/:id",
      "DELETE /products/:id",
      "GET    /products/category/:category",
    ],
  });
});

// 1. GET /products — Display all products
app.get("/products", (req, res) => {
  res.json({
    count: products.length,
    products,
  });
});

// 6. GET /products/category/:category — Filter products by category
// Registered BEFORE /products/:id so route matching is explicit and unambiguous.
app.get("/products/category/:category", (req, res) => {
  const category = req.params.category.trim();
  const filtered = products.filter(
    (p) => p.category.toLowerCase() === category.toLowerCase()
  );

  if (filtered.length === 0) {
    return res.status(404).json({
      message: `No products found for category '${category}'`,
    });
  }

  res.json({
    category,
    count: filtered.length,
    products: filtered,
  });
});

// 2. GET /products/:id — Display a particular product
app.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      message: `Invalid product ID '${req.params.id}'. ID must be a positive integer.`,
    });
  }

  const product = products.find((p) => p.id === id);
  if (!product) {
    return res.status(404).json({
      message: `Product with ID ${id} not found`,
    });
  }

  res.json(product);
});

// 3. POST /products — Add a new product
app.post("/products", (req, res) => {
  const { name, category, price, quantity } = req.body || {};

  if (!name || !category || price === undefined || quantity === undefined) {
    return res.status(400).json({
      message: "Fields 'name', 'category', 'price', and 'quantity' are required",
    });
  }

  const parsedPrice = Number(price);
  const parsedQty = Number(quantity);

  if (Number.isNaN(parsedPrice) || parsedPrice < 0) {
    return res.status(400).json({ message: "Field 'price' must be a non-negative number" });
  }
  if (!Number.isInteger(parsedQty) || parsedQty < 0) {
    return res.status(400).json({ message: "Field 'quantity' must be a non-negative integer" });
  }

  const newProduct = {
    id: nextId++,
    name: String(name).trim(),
    category: String(category).trim(),
    price: parsedPrice,
    quantity: parsedQty,
  };

  products.push(newProduct);
  res.status(201).json({
    message: "Product added successfully",
    product: newProduct,
  });
});

// 4. PUT /products/:id — Update an existing product
app.put("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      message: `Invalid product ID '${req.params.id}'. ID must be a positive integer.`,
    });
  }

  const product = products.find((p) => p.id === id);
  if (!product) {
    return res.status(404).json({
      message: `Product with ID ${id} not found`,
    });
  }

  const { name, category, price, quantity } = req.body || {};
  if (
    name === undefined &&
    category === undefined &&
    price === undefined &&
    quantity === undefined
  ) {
    return res.status(400).json({
      message: "Provide at least one field ('name', 'category', 'price', 'quantity') to update",
    });
  }

  if (name !== undefined) product.name = String(name).trim();
  if (category !== undefined) product.category = String(category).trim();
  if (price !== undefined) {
    const parsedPrice = Number(price);
    if (Number.isNaN(parsedPrice) || parsedPrice < 0) {
      return res.status(400).json({ message: "Field 'price' must be a non-negative number" });
    }
    product.price = parsedPrice;
  }
  if (quantity !== undefined) {
    const parsedQty = Number(quantity);
    if (!Number.isInteger(parsedQty) || parsedQty < 0) {
      return res.status(400).json({ message: "Field 'quantity' must be a non-negative integer" });
    }
    product.quantity = parsedQty;
  }

  res.json({
    message: "Product updated successfully",
    product,
  });
});

// 5. DELETE /products/:id — Delete a product
app.delete("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      message: `Invalid product ID '${req.params.id}'. ID must be a positive integer.`,
    });
  }

  const index = products.findIndex((p) => p.id === id);
  if (index === -1) {
    return res.status(404).json({
      message: `Product with ID ${id} not found`,
    });
  }

  const [deletedProduct] = products.splice(index, 1);
  res.json({
    message: "Product deleted successfully",
    product: deletedProduct,
  });
});

// Invalid JSON error handler
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ message: "Invalid JSON payload" });
  }
  next(err);
});

// 404 fallback
app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.method} ${req.originalUrl} not found` });
});

app.listen(PORT, () => {
  console.log(`Product Management API running at http://localhost:${PORT}`);
});
