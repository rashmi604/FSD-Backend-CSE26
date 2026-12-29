# Experiment 7: MongoDB Setup (`studentDB.students`)

## Objective
Install MongoDB locally (or use MongoDB Atlas) and create a new database named **`studentDB`** with a collection named **`students`**.

## Option A — Local MongoDB Setup
1. Download and install **MongoDB Community Server** from https://www.mongodb.com/try/download/community.
2. Start the MongoDB service (`mongod`).
3. Open **MongoDB Shell (`mongosh`)** and run:
   ```javascript
   use studentDB
   db.createCollection("students")
   show dbs
   show collections
   ```
   Or execute the provided script directly:
   ```bash
   mongosh mongosh-setup.js
   ```

## Option B — MongoDB Atlas Setup
1. Create a free cluster at https://www.mongodb.com/atlas.
2. Add a database user and allow your IP address.
3. Copy the connection string into `.env`:
   ```env
   MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority
   DB_NAME=studentDB
   ```

## Run via Node.js
```bash
npm install
cp .env.example .env
npm start
```

> Note: In MongoDB, a newly created database appears in `show dbs` once it contains at least one collection or document. Creating the `students` collection persists `studentDB`.
