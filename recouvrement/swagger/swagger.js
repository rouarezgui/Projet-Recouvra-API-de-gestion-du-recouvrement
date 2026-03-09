const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Recouvra API",
      version: "1.0.0",
      description: "API de gestion de recouvrement"
    },
    servers: [
      { url: "http://localhost:4000" }
    ]
  },
  apis: ["./routes/*.js"]
};

module.exports = swaggerJsdoc(options);