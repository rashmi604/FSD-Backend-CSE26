const fs = require("fs").promises;
const path = require("path");

const dataDir = path.join(__dirname, "files-async");
const filePath = path.join(dataDir, "student-async.txt");
const renamedPath = path.join(dataDir, "student-async-updated.txt");

async function runAsyncCRUD() {
  console.log("=== Asynchronous File CRUD (fs.promises) ===");

  try {
    await fs.mkdir(dataDir, { recursive: true });

    // 1. CREATE
    await fs.writeFile(filePath, "Name: Aarav Sharma\nCourse: B.Tech CSE\n", "utf8");
    console.log("[CREATE] File created:", filePath);

    // 2. READ
    let content = await fs.readFile(filePath, "utf8");
    console.log("[READ] Initial content:\n" + content.trim());

    // 3. UPDATE (Append)
    await fs.appendFile(filePath, "Semester: III\nStatus: Active\n", "utf8");
    content = await fs.readFile(filePath, "utf8");
    console.log("[UPDATE] Content after append:\n" + content.trim());

    // 4. RENAME
    await fs.rename(filePath, renamedPath);
    console.log("[RENAME] File renamed to:", path.basename(renamedPath));

    // 5. DELETE
    await fs.unlink(renamedPath);
    console.log("[DELETE] File deleted successfully:", path.basename(renamedPath));

    await fs.rmdir(dataDir);
    console.log("[CLEANUP] Temporary directory removed.");
  } catch (err) {
    console.error("[ERROR]", err.message);
    process.exitCode = 1;
  }
}

runAsyncCRUD();
