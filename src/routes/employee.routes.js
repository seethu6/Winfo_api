const express = require('express');
const router = express.Router();
const {
    createEmployee,
    updateEmployee,
    deleteEmployee,
    getEmployees,
} = require('../controllers/employee.controller');

/**
 * @swagger
 * components:
 *   schemas:
 *     Employee:
 *       type: object
 *       required:
 *         - empname
 *         - empemail
 *         - password
 *         - empsalary
 *       properties:
 *         uuid:
 *           type: string
 *           description: Auto-generated UUID
 *         empname:
 *           type: string
 *           description: Employee name
 *         empemail:
 *           type: string
 *           description: Employee email (unique and immutable)
 *         password:
 *           type: string
 *           description: Employee password (will be hashed)
 *         empsalary:
 *           type: number
 *           description: Employee salary
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *       example:
 *         uuid: "123e4567-e89b-12d3-a456-426614174000"
 *         empname: "John Doe"
 *         empemail: "john@example.com"
 *         empsalary: 75000
 *         createdAt: "2024-01-01T00:00:00.000Z"
 *         updatedAt: "2024-01-01T00:00:00.000Z"
 */

/**
 * @swagger
 * /api/employees:
 *   post:
 *     summary: Create a new employee
 *     tags: [Employees]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - empname
 *               - empemail
 *               - password
 *               - empsalary
 *             properties:
 *               empname:
 *                 type: string
 *               empemail:
 *                 type: string
 *               password:
 *                 type: string
 *               empsalary:
 *                 type: number
 *             example:
 *               empname: "John Doe"
 *               empemail: "john@example.com"
 *               password: "securepassword123"
 *               empsalary: 75000
 *     responses:
 *       201:
 *         description: Employee created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 data:
 *                   $ref: '#/components/schemas/Employee'
 *       400:
 *         description: Bad request - missing required fields
 *       409:
 *         description: Conflict - email already exists
 */
router.post('/', createEmployee);

/**
 * @swagger
 * /api/employees/{uuid}:
 *   patch:
 *     summary: Update an employee by UUID
 *     tags: [Employees]
 *     parameters:
 *       - in: path
 *         name: uuid
 *         required: true
 *         schema:
 *           type: string
 *         description: Employee UUID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               empname:
 *                 type: string
 *               password:
 *                 type: string
 *               empsalary:
 *                 type: number
 *             example:
 *               empname: "John Smith"
 *               empsalary: 80000
 *     responses:
 *       200:
 *         description: Employee updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 data:
 *                   $ref: '#/components/schemas/Employee'
 *       404:
 *         description: Employee not found
 */
router.patch('/:uuid', updateEmployee);

/**
 * @swagger
 * /api/employees/{uuid}:
 *   delete:
 *     summary: Delete an employee by UUID
 *     tags: [Employees]
 *     parameters:
 *       - in: path
 *         name: uuid
 *         required: true
 *         schema:
 *           type: string
 *         description: Employee UUID
 *     responses:
 *       200:
 *         description: Employee deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       404:
 *         description: Employee not found
 */
router.delete('/:uuid', deleteEmployee);

/**
 * @swagger
 * /api/employees/list:
 *   post:
 *     summary: Get employees with pagination, sorting, and filtering
 *     tags: [Employees]
 *     parameters:
 *       - in: query
 *         name: pageSize
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of records per page
 *       - in: query
 *         name: pageNumber
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: sortColumn
 *         schema:
 *           type: string
 *           enum: [empname, empemail, empsalary, createdAt]
 *           default: createdAt
 *         description: Column to sort by
 *       - in: query
 *         name: sortOrder
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *           default: desc
 *         description: Sort order
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               empname:
 *                 type: string
 *                 description: Filter by name (partial match, case-insensitive)
 *               empemail:
 *                 type: string
 *                 description: Filter by email (exact match)
 *               empsalary:
 *                 type: number
 *                 description: Filter by salary (exact match)
 *             example:
 *               empname: "John"
 *     responses:
 *       200:
 *         description: List of employees
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Employee'
 *                 pageNumber:
 *                   type: integer
 *                 pageSize:
 *                   type: integer
 *                 totalRecords:
 *                   type: integer
 *                 totalPages:
 *                   type: integer
 */
router.post('/list', getEmployees);

module.exports = router;
