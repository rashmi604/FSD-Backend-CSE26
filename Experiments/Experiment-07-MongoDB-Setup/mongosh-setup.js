// Run with: mongosh mongosh-setup.js
// Switches to (or creates) studentDB and explicitly creates the students collection.

const targetDB = db.getSiblingDB("studentDB");

const existing = targetDB.getCollectionNames();
if (!existing.includes("students")) {
  targetDB.createCollection("students", {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: ["name", "age", "branch"],
        properties: {
          name: { bsonType: "string", description: "Student name is required" },
          age: { bsonType: "int", minimum: 15, description: "Student age must be >= 15" },
          branch: { bsonType: "string", description: "Branch is required" },
          email: { bsonType: "string", description: "Optional email address" },
        },
      },
    },
  });
  print("Created collection 'students' in database 'studentDB'.");
} else {
  print("Collection 'students' already exists in database 'studentDB'.");
}

print("Collections in studentDB:", targetDB.getCollectionNames());
