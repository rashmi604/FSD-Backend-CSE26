const API_URL = "/books";

const booksBody = document.getElementById("booksBody");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const openAddBtn = document.getElementById("openAddBtn");
const bookModal = document.getElementById("bookModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const cancelBtn = document.getElementById("cancelBtn");
const bookForm = document.getElementById("bookForm");
const modalTitle = document.getElementById("modalTitle");
const saveBtn = document.getElementById("saveBtn");
const toastEl = document.getElementById("toast");

const statTotal = document.getElementById("statTotal");
const statAvailable = document.getElementById("statAvailable");
const statIssued = document.getElementById("statIssued");
const statCategories = document.getElementById("statCategories");

const fields = {
  id: document.getElementById("bookId"),
  title: document.getElementById("title"),
  author: document.getElementById("author"),
  category: document.getElementById("category"),
  isbn: document.getElementById("isbn"),
  year: document.getElementById("year"),
  status: document.getElementById("status"),
};

let allBooks = [];
let toastTimer = null;

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function showToast(message, isError = false) {
  clearTimeout(toastTimer);
  toastEl.textContent = message;
  toastEl.classList.toggle("error", isError);
  toastEl.classList.remove("hidden");
  toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 3000);
}

function updateStats(books) {
  const available = books.filter((b) => b.status === "Available").length;
  const issued = books.filter((b) => b.status === "Issued").length;
  const categories = new Set(books.map((b) => b.category.toLowerCase())).size;

  statTotal.textContent = books.length;
  statAvailable.textContent = available;
  statIssued.textContent = issued;
  statCategories.textContent = categories;
}

function renderBooks(books) {
  if (books.length === 0) {
    booksBody.innerHTML =
      '<tr><td colspan="7" class="empty-cell">No matching books found. Add a book to get started.</td></tr>';
    return;
  }

  booksBody.innerHTML = books
    .map(
      (book) => `
      <tr>
        <td>${escapeHtml(book.id)}</td>
        <td>
          <div class="book-title">${escapeHtml(book.title)}</div>
          <div class="book-isbn">${escapeHtml(book.isbn || "—")}</div>
        </td>
        <td>${escapeHtml(book.author)}</td>
        <td><span class="category-pill">${escapeHtml(book.category)}</span></td>
        <td>${escapeHtml(book.year || "—")}</td>
        <td>
          <span class="badge ${book.status === "Available" ? "badge-available" : "badge-issued"}">
            ${escapeHtml(book.status)}
          </span>
        </td>
        <td class="actions-col">
          <div class="action-group">
            <button class="btn btn-ghost btn-sm" data-action="edit" data-id="${book.id}">Edit</button>
            <button class="btn btn-danger btn-sm" data-action="delete" data-id="${book.id}">Delete</button>
          </div>
        </td>
      </tr>
    `
    )
    .join("");
}

async function fetchBooks() {
  try {
    const params = new URLSearchParams();
    if (searchInput.value.trim()) params.set("search", searchInput.value.trim());
    if (statusFilter.value) params.set("status", statusFilter.value);

    const url = params.toString() ? `${API_URL}?${params}` : API_URL;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed to load books");
    const books = await response.json();

    // Fetch full list stats when unfiltered, otherwise keep stats synchronized
    if (!params.toString()) {
      allBooks = books;
      updateStats(allBooks);
    }
    renderBooks(books);
  } catch (err) {
    showToast(err.message, true);
  }
}

async function refreshAll() {
  try {
    const res = await fetch(API_URL);
    if (res.ok) {
      allBooks = await res.json();
      updateStats(allBooks);
    }
    await fetchBooks();
  } catch (err) {
    showToast(err.message, true);
  }
}

function openModal(book = null) {
  if (book) {
    modalTitle.textContent = "Edit Book";
    saveBtn.textContent = "Update Book";
    fields.id.value = book.id;
    fields.title.value = book.title;
    fields.author.value = book.author;
    fields.category.value = book.category;
    fields.isbn.value = book.isbn || "";
    fields.year.value = book.year || "";
    fields.status.value = book.status;
  } else {
    modalTitle.textContent = "Add New Book";
    saveBtn.textContent = "Save Book";
    bookForm.reset();
    fields.id.value = "";
    fields.status.value = "Available";
  }
  bookModal.classList.remove("hidden");
  fields.title.focus();
}

function closeModal() {
  bookModal.classList.add("hidden");
}

bookForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const id = fields.id.value;
  const payload = {
    title: fields.title.value.trim(),
    author: fields.author.value.trim(),
    category: fields.category.value.trim(),
    isbn: fields.isbn.value.trim(),
    year: fields.year.value ? Number(fields.year.value) : undefined,
    status: fields.status.value,
  };

  try {
    const response = await fetch(id ? `${API_URL}/${id}` : API_URL, {
      method: id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || "Operation failed");
    }

    showToast(id ? "Book updated successfully" : "Book added successfully");
    closeModal();
    await refreshAll();
  } catch (err) {
    showToast(err.message, true);
  }
});

booksBody.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const id = Number(button.dataset.id);
  const action = button.dataset.action;

  if (action === "edit") {
    const book = allBooks.find((b) => b.id === id);
    if (book) openModal(book);
    return;
  }

  if (action === "delete") {
    const book = allBooks.find((b) => b.id === id);
    const label = book ? `"${book.title}"` : `book #${id}`;
    if (!confirm(`Delete ${label}?`)) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Delete failed");
      showToast("Book deleted successfully");
      await refreshAll();
    } catch (err) {
      showToast(err.message, true);
    }
  }
});

openAddBtn.addEventListener("click", () => openModal());
closeModalBtn.addEventListener("click", closeModal);
cancelBtn.addEventListener("click", closeModal);
bookModal.addEventListener("click", (e) => {
  if (e.target === bookModal) closeModal();
});
searchInput.addEventListener("input", fetchBooks);
statusFilter.addEventListener("change", fetchBooks);

refreshAll();
