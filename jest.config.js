/** @type {import('ts-jest').JestConfigWithTsJest}*/ // Aqui estou configurando para fazer os testes
module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  setupFiles: ["dotenv/config"],
};
