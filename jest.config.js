export default {
  testEnvironment: "node",
  roots: ["<rootDir>/packages/backend"],
  transform: {
    "^.+\\.js$": "babel-jest",
  },
  testPathIgnorePatterns: ["<rootDir>/packages/frontend-client/"],
};
