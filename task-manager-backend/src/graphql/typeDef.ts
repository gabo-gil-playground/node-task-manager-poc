export const typeDefs = `#graphql
  type User {
    id: ID!
    name: String!
    email: String!
    tasks: [Task!]
  }

  type Task {
    id: ID!
    title: String!
    description: String
    completed: Boolean!
    author: User!
  }

  input CreateTaskInput {
    title: String!
    description: String
    userId: Int!
  }

  type Query {
    tasks: [Task!]!
    users: [User!]!
  }

  type Mutation {
    createTask(input: CreateTaskInput!): Task!
    deleteTask(id: ID!): Task!
    toggleTask(id: ID!, completed: Boolean!): Task!
    createUser(name: String!, email: String!): User!
    updateUser(id: ID!, name: String!): User!
    deleteUser(id: ID!): User!
  }
`;