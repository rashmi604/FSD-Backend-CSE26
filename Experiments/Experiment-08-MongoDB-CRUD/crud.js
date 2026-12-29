require("dotenv").config();
const { MongoClient } = require("mongodb");

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017";
const DB_NAME = process.env.DB_NAME || "studentDB";

async function runCRUD() {
  const client = new MongoClient(MONGO_URI);

  try {
    await client.connect();
    console.log("Connected to MongoDB:", MONGO_URI);

    const db = client.db(DB_NAME);
    const students = db.collection("students");

    // Clear existing records so the experiment output is reproducible
    await students.deleteMany({});

    // 1. Insert 5 student records
    const sampleStudents = [
      { name: "Rashmi Rajput", age: 20, branch: "CSE", email: "rashmi@example.com" },
      { name: "Aarav Sharma", age: 22, branch: "IT", email: "aarav@example.com" },
      { name: "Priya Verma", age: 21, branch: "CSE", email: "priya@example.com" },
      { name: "Rohan Mehta", age: 19, branch: "ECE", email: "rohan@example.com" },
      { name: "Neha Gupta", age: 23, branch: "ME", email: "neha@example.com" },
    ];

    const insertResult = await students.insertMany(sampleStudents);
    console.log(`\n[1. INSERT] Inserted ${insertResult.insertedCount} student records.`);

    // 2. Find all students older than 20
    const olderThan20 = await students.find({ age: { $gt: 20 } }).toArray();
    console.log("\n[2. FIND] Students older than 20:");
    console.table(olderThan20.map(({ name, age, branch }) => ({ name, age, branch })));

    // 3. Update a student's age using $set
    const updateResult = await students.updateOne(
      { name: "Rohan Mehta" },
      { $set: { age: 21 } }
    );
    const updatedStudent = await students.findOne({ name: "Rohan Mehta" });
    console.log(
      `\n[3. UPDATE] Matched: ${updateResult.matchedCount}, Modified: ${updateResult.modifiedCount}`
    );
    console.log("Updated record:", { name: updatedStudent.name, age: updatedStudent.age });

    // 4. Delete one student
    const deleteResult = await students.deleteOne({ name: "Neha Gupta" });
    console.log(`\n[4. DELETE] Deleted count: ${deleteResult.deletedCount} (Neha Gupta)`);

    // Final collection snapshot
    const remaining = await students.find().toArray();
    console.log(`\n[FINAL] Remaining students (${remaining.length}):`);
    console.table(remaining.map(({ name, age, branch }) => ({ name, age, branch })));
  } catch (err) {
    console.error("CRUD operation failed:", err.message);
    process.exitCode = 1;
  } finally {
    await client.close();
    console.log("\nMongoDB connection closed.");
  }
}

runCRUD();
