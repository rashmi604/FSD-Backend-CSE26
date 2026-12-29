const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let nextId = 5;
let books = [
  {
    id: 1,
    title: "Clean Code",
    author: "Robert C. Martin",
    isbn: "978-0132350884",
    category: "Programming",
    year: 2008,
    status: "Available",
  },
  {
    id: 2,
    title: "Designing Data-Intensive Applications",
    author: "Martin Kleppmann",
    isbn: "978-1449373320",
    category: "Databases",
    year: 2017,
    status: "Issued",
  },
  {
    id: 3,
    title: "You Don't Know JS Yet",
    author: "Kyle Simpson",
    isbn: "978-1091210099",
    category: "JavaScript",
    year: 2020,
    status: "Available",
  },
  {
    id: 4,
    title: "Web Development with Node and Express",
    author: "Ethan Brown",
    isbn: "978-1492053514",
    category: "Backend",
    year: 2019,
    status: "Available",
  },
];

// GET /books — Display all books (with optional search & status filter)
app.get("/books", (req, res) => {
  const { search, status } = req.query;
  let result = [...books];

  if (search) {
    const q = String(search).toLowerCase().trim();
    result = result.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.isbn.toLowerCase().includes(q)
    );
  }

  if (status && (status === "Available" || status === "Issued")) {
    result = result.filter((b) => b.status === status);
  }

  res.json(result);
});

// POST /books — Add a new book
app.post("/books", (req, res) => {
  const { title, author, isbn, category, year, status } = req.body || {};

  if (!title || !author || !category) {
    return res.status(400).json({
      message: "Title, author, and category are required.",
    });
  }

  const parsedYear = year ? Number(year) : new Date().getFullYear();
  if (Number.isNaN(parsedYear) || parsedYear < 1000 || parsedYear > 2100) {
    return res.status(400).json({ message: "Please enter a valid publication year." });
  }

  const validStatus = status === "Issued" ? "Issued" : "Available";

  const newBook = {
    id: nextId++,
    title: String(title).trim(),
    author: String(author).trim(),
    isbn: isbn ? String(isbn).trim() : `978-${Math.floor(1000000000 + Math.random() * 9000000000)}`,
    category: String(category).trim(),
    year: parsedYear,
    status: validStatus,
  };

  books.unshift(newBook);
  res.status(201).json({
    message: "Book added successfully",
    book: newBook,
  });
});

// PUT /books/:id — Update book details
app.put("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({ message: `Book with ID ${id} not found.` });
  }

  const { title, author, isbn, category, year, status } = req.body || {};

  if (title !== undefined) {
    if (!String(title).trim()) return res.status(400).json({ message: "Title cannot be empty." });
    book.title = String(title).trim();
  }
  if (author !== undefined) {
    if (!String(author).trim()) return res.status(400).json({ message: "Author cannot be empty." });
    book.author = String(author).trim();
  }
  if (isbn !== undefined) book.isbn = String(isbn).trim();
  if (category !== undefined) {
    if (!String(category).trim()) return res.status(400).json({ message: "Category cannot be empty." });
    book.category = String(category).trim();
  }
  if (year !== undefined) {
    const parsedYear = Number(year);
    if (Number.isNaN(parsedYear) || parsedYear < 1000 || parsedYear > 2100) {
      return res.status(400).json({ message: "Please enter a valid publication year." });
    }
    book.year = parsedYear;
  }
  if (status !== undefined) {
    if (status !== "Available" && status !== "Issued") {
      return res.status(400).json({ message: "Status must be 'Available' or 'Issued'." });
    }
    book.status = status;
  }

  res.json({
    message: "Book updated successfully",
    book,
  });
});

// DELETE /books/:id — Delete a book
app.delete("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);

  if (index === -1) {
    return res.status(404).json({ message: `Book with ID ${id} not found.` });
  }

  const [deletedBook] = books.splice(index, 1);
  res.json({
    message: "Book deleted successfully",
    book: deletedBook,
  });
});

app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.method} ${req.originalUrl} not found` });
});

app.listen(PORT, () => {
  console.log(`Library Management System running at http://localhost:${PORT}`);
});
