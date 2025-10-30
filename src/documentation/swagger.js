const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Tripitify API',
      version: '1.0.0',
      description: 'A comprehensive trip planning API with user authentication and onboarding',
      contact: {
        name: 'Tripitify Team',
        email: 'support@tripitify.com',
      },
    },
    servers: [
      {
        url:
          process.env.NODE_ENV === 'production'
            ? 'https://api.tripitify.com'
            : `http://localhost:${process.env.PORT || 3000}`,
        description:
          process.env.NODE_ENV === 'production'
            ? 'Production server'
            : 'Development server',
      },
    ],
    components: {
      securitySchemes: {
        
        xAuthToken: {
          type: 'apiKey',
          in: 'header',
          name: 'x-auth-token',
          description: 'Enter your authentication token here (no "Bearer" prefix needed)',
        },
      },
      schemas: {
        Error: {
          type: 'object',
          properties: {
            status: { type: 'string', example: 'error' },
            message: { type: 'string' },
            data: { type: 'object', nullable: true },
          },
        },
        Success: {
          type: 'object',
          properties: {
            status: { type: 'string', example: 'success' },
            message: { type: 'string' },
            data: { type: 'object', nullable: true },
          },
        },
      },
    },
    security: [
      {
        xAuthToken: [],
      },
    ],
  },
  apis: ['./src/documentation/*.documentation.js'],
};

const specs = swaggerJsdoc(options);

module.exports = {
  swaggerUi,
  specs,
};
