# Experiment 4: Basic GraphQL API (`express-graphql`)

## Objective
Set up a basic GraphQL API using `express` and `express-graphql` with GraphiQL interactive explorer enabled.

## How to Run
```bash
npm install
npm start
```
Open `http://localhost:4000/graphql` in your browser to use GraphiQL.

## Sample Queries & Mutations

### Hello Query
```graphql
query {
  hello
}
```

### Get All Students
```graphql
query {
  students {
    id
    name
    branch
    semester
  }
}
```

### Get Student by ID
```graphql
query {
  student(id: "1") {
    id
    name
    branch
  }
}
```

### Add Student (Mutation)
```graphql
mutation {
  addStudent(input: { name: "Karan Mehta", branch: "ECE", semester: 3 }) {
    id
    name
    branch
    semester
  }
}
```

### Delete Student (Mutation)
```graphql
mutation {
  deleteStudent(id: "2")
}
```
