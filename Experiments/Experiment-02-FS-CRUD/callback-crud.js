const fs = require("fs");
const path = require("path");

const dataDir = path.join(__dirname, "files-callback");
const filePath = path.join(dataDir, "student-callback.txt");

console.log("=== Callback-based File CRUD (fs module) ===");

fs.mkdir(dataDir, { recursive: true }, (mkdirErr) => {
  if (mkdirErr) return console.error("[MKDIR ERROR]", mkdirErr.message);

  // 1. CREATE
  fs.writeFile(filePath, "Hello from Node.js fs callback API!\n", "utf8", (writeErr) => {
    if (writeErr) return console.error("[CREATE ERROR]", writeErr.message);
    console.log("[CREATE] File written.");

    // 2. UPDATE
    fs.appendFile(filePath, "Updated line added asynchronously.\n", "utf8", (appendErr) => {
      if (appendErr) return console.error("[UPDATE ERROR]", appendErr.message);
      console.log("[UPDATE] Content appended.");

      // 3. READ
      fs.readFile(filePath, "utf8", (readErr, data) => {
        if (readErr) return console.error("[READ ERROR]", readErr.message);
        console.log("[READ] File content:\n" + data.trim());

        // 4. DELETE
        fs.unlink(filePath, (unlinkErr) => {
          if (unlinkErr) return console.error("[DELETE ERROR]", unlinkErr.message);
          console.log("[DELETE] File deleted.");

          fs.rmdir(dataDir, (rmdirErr) => {
            if (rmdirErr) return console.error("[CLEANUP ERROR]", rmdirErr.message);
            console.log("[CLEANUP] Temporary directory removed.");
          });
        });
      });
    });
  });
});
