const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
const path = require('path');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Product API',
      version: '1.0.0',
      description: 'API Documentation for Product Service',
    },
    servers: [
      {
        url: 'http://localhost:3000', // ตั้ง base URL ให้ตรงกับที่รัน
      },
    ],
  },
  apis: [path.join(__dirname, 'routes', '*.js')], // ใช้ path.join กันพลาด
};

const specs = swaggerJsdoc(options);

module.exports = { swaggerUi, specs };
