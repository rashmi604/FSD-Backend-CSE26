// Run with: mongosh mongosh-crud.js

const studentDB = db.getSiblingDB("studentDB");
const students = studentDB.students;

// Clean slate for repeatable lab run
students.deleteMany({});

// 1. Insert 5 student records
const insertResult = students.insertMany([
  { name: "Rashmi Rajput", age: 20, branch: "CSE", email: "rashmi@example.com" },
  { name: "Aarav Sharma", age: 22, branch: "IT", email: "aarav@example.com" },
  { name: "Priya Verma", age: 21, branch: "CSE", email: "priya@example.com" },
  { name: "Rohan Mehta", age: 19, branch: "ECE", email: "rohan@example.com" },
  { name: "Neha Gupta", age: 23, branch: "ME", email: "neha@example.com" },
]);
print("1. Inserted 5 students:", insertResult.insertedIds);

// 2. Find all students older than 20
print("\n2. Students older than 20:");
printjson(students.find({ age: { $gt: 20 } }).toArray());

// 3. Update a student's age using $set
const updateResult = students.updateOne(
  { name: "Rohan Mehta" },
  { $set: { age: 21 } }
);
print("\n3. Updated Rohan Mehta's age using $set:", updateResult);
printjson(students.findOne({ name: "Rohan Mehta" }));

// 4. Delete one student
const deleteResult = students.deleteOne({ name: "Neha Gupta" });
print("\n4. Deleted Neha Gupta:", deleteResult);

print("\nFinal students collection:");
printjson(students.find().toArray());
