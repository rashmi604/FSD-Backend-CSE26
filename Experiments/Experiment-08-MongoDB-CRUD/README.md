# Experiment 8: MongoDB CRUD Operations (`studentDB.students`)

## Objective
Perform the following operations on the `studentDB.students` collection:
1. Insert **5 student records**.
2. Find all students **older than 20** (`{ age: { $gt: 20 } }`).
3. Update a student's age using **`$set`**.
4. Delete **one student**.

## Run with Node.js
```bash
npm install
cp .env.example .env
npm start
```

## Run with `mongosh`
```bash
mongosh mongosh-crud.js
```
