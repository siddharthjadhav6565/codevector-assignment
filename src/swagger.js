// src/swagger.js
const swaggerJsDoc = require("swagger-jsdoc");

module.exports = swaggerJsDoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Products API",
      version: "1.0.0"
    }
  },
  apis: ["./src/routes/*.js"]
});