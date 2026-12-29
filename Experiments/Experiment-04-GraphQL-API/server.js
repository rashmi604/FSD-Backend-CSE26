const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema } = require("graphql");

const app = express();
const PORT = process.env.PORT || 4000;

// In-memory sample data
let nextId = 4;
const students = [
  { id: "1", name: "Rashmi Rajput", branch: "CSE", semester: 3 },
  { id: "2", name: "Aarav Sharma", branch: "IT", semester: 3 },
  { id: "3", name: "Priya Verma", branch: "CSE", semester: 5 },
];

// GraphQL Schema
const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    branch: String!
    semester: Int!
  }

  input StudentInput {
    name: String!
    branch: String!
    semester: Int!
  }

  type Query {
    hello: String!
    students: [Student!]!
    student(id: ID!): Student
  }

  type Mutation {
    addStudent(input: StudentInput!): Student!
    deleteStudent(id: ID!): Boolean!
  }
`);

// Root Resolver
const root = {
  hello: () => "Hello World from GraphQL API!",

  students: () => students,

  student: ({ id }) => students.find((s) => s.id === String(id)) || null,

  addStudent: ({ input }) => {
    const newStudent = {
      id: String(nextId++),
      name: input.name.trim(),
      branch: input.branch.trim(),
      semester: input.semester,
    };
    students.push(newStudent);
    return newStudent;
  },

  deleteStudent: ({ id }) => {
    const index = students.findIndex((s) => s.id === String(id));
    if (index === -1) return false;
    students.splice(index, 1);
    return true;
  },
};

app.get("/", (req, res) => {
  res.json({
    message: "Basic GraphQL API is running",
    endpoint: `http://localhost:${PORT}/graphql`,
  });
});

app.use(
  "/graphql",
  graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true,
  })
);

app.listen(PORT, () => {
  console.log(`GraphQL server running at http://localhost:${PORT}/graphql`);
});
