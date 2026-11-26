import nextJest from "next/jest.js";

const createJestConfig = nextJest({
  dir: "./",
});

/** @type {import('jest').Config} */
const config = {
  coverageProvider: "v8",
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
  },
  testPathIgnorePatterns: ["<rootDir>/.next/", "<rootDir>/node_modules/", "<rootDir>/.agents/"],
  collectCoverageFrom: [
    "src/lib/**/*.js",
    "src/components/ui/**/*.js",
    "src/components/common/**/*.js",
    "!src/**/*.test.js",
    "!src/**/index.js",
  ],
};

export default createJestConfig(config);
