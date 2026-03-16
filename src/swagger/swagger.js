const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Employee Management API',
            version: '1.0.0',
            description: 'A production-ready backend application for employee management with CRUD operations, pagination, sorting, and filtering',
            contact: {
                name: 'API Support',
            },
        },
        servers: [
            {
                url: `http://localhost:${process.env.PORT || 3000}`,
                description: 'Development server',
            },
        ],
        tags: [
            {
                name: 'Employees',
                description: 'Employee management endpoints',
            },
        ],
    },
    apis: ['./src/routes/*.js'], // Path to the API routes
};

const swaggerSpec = swaggerJsdoc(options);

const setupSwagger = (app) => {
    // Swagger UI
    app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
    
    // Raw OpenAPI JSON endpoint
    app.get('/api-docs.json', (req, res) => {
        res.setHeader('Content-Type', 'application/json');
        res.send(swaggerSpec);
    });
    
    console.log(`Swagger documentation available at http://localhost:${process.env.PORT || 3000}/api-docs`);
    console.log(`OpenAPI JSON available at http://localhost:${process.env.PORT || 3000}/api-docs.json`);
};

module.exports = setupSwagger;
