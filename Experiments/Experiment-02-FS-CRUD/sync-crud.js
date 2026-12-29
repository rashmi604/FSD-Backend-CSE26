const fs = require("fs");
const path = require("path");

const dataDir = path.join(__dirname, "files");
const filePath = path.join(dataDir, "student-sync.txt");
const renamedPath = path.join(dataDir, "student-sync-updated.txt");

console.log("=== Synchronous File CRUD (fs module) ===");

// Ensure working directory exists
fs.mkdirSync(dataDir, { recursive: true });

// 1. CREATE
fs.writeFileSync(filePath, "Name: Rashmi Rajput\nCourse: B.Tech CSE\n", "utf8");
console.log("[CREATE] File created:", filePath);

// 2. READ
let content = fs.readFileSync(filePath, "utf8");
console.log("[READ] Initial content:\n" + content.trim());

// 3. UPDATE (Append)
fs.appendFileSync(filePath, "Semester: III\nSubject: FSD Workshop-I\n", "utf8");
content = fs.readFileSync(filePath, "utf8");
console.log("[UPDATE] Content after append:\n" + content.trim());

// 4. RENAME
fs.renameSync(filePath, renamedPath);
console.log("[RENAME] File renamed to:", path.basename(renamedPath));

// 5. DELETE
fs.unlinkSync(renamedPath);
console.log("[DELETE] File deleted successfully:", path.basename(renamedPath));

// Clean up empty directory if nothing else is in it
fs.rmdirSync(dataDir);
console.log("[CLEANUP] Temporary directory removed.");
