# Employee Management API

A production-ready backend application built with Node.js, Express.js, and MongoDB for managing employee records with full CRUD operations, pagination, sorting, and filtering capabilities.

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB Atlas** - Cloud database
- **Mongoose** - ODM for MongoDB
- **bcrypt** - Password hashing
- **uuid** (v4) - Unique identifier generation
- **dotenv** - Environment variable management
- **cors** - Cross-Origin Resource Sharing
- **swagger-jsdoc** & **swagger-ui-express** - API documentation

## Features

- ✅ Create, Read, Update, Delete (CRUD) operations for employees
- ✅ Secure password hashing with bcrypt
- ✅ Auto-generated UUID for each employee
- ✅ Email immutability (cannot be changed after creation)
- ✅ Pagination, sorting, and filtering for employee listing
- ✅ Comprehensive API documentation with Swagger UI
- ✅ CORS enabled for cross-origin requests
- ✅ Centralized error handling
- ✅ Input validation

## Installation

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
Create a `.env` file in the root directory (already created with your credentials)

3. Start the server:
```bash
npm start
```

The server will start on `http://localhost:3000`

## API Documentation

Once the server is running, access the interactive Swagger documentation at:
```
http://localhost:3000/api-docs
```

## API Endpoints

### 1. Create Employee
- **Endpoint:** `POST /api/employees`
- **Body:**
```json
{
  "empname": "John Doe",
  "empemail": "john@example.com",
  "password": "securepassword123",
  "empsalary": 75000
}
```

### 2. Update Employee
- **Endpoint:** `PATCH /api/employees/:uuid`
- **Body:**
```json
{
  "empname": "John Smith",
  "password": "newpassword123",
  "empsalary": 80000
}
```

### 3. Delete Employee
- **Endpoint:** `DELETE /api/employees/:uuid`

### 4. List Employees (with Pagination, Sorting & Filtering)
- **Endpoint:** `POST /api/employees/list`
- **Query Parameters:**
  - `pageSize` (default: 10)
  - `pageNumber` (default: 1)
  - `sortColumn` (empname | empemail | empsalary | createdAt)
  - `sortOrder` (asc | desc)
- **Body (filters):**
```json
{
  "empname": "John",
  "empemail": "john@example.com",
  "empsalary": 75000
}
```

## Project Structure

```
src/
 ├── config/
 │   └── db.js                    # MongoDB connection
 ├── models/
 │   └── employee.model.js        # Employee schema & model
 ├── controllers/
 │   └── employee.controller.js   # Business logic
 ├── routes/
 │   └── employee.routes.js       # API routes & Swagger docs
 ├── middlewares/
 │   ├── error.middleware.js      # Error handling
 │   └── cors.middleware.js       # CORS configuration
 ├── swagger/
 │   └── swagger.js               # Swagger setup
 ├── app.js                       # Express app setup
 └── server.js                    # Server entry point
```

## Security Features

- Passwords are hashed using bcrypt before storage
- Passwords are never returned in API responses
- Email addresses are immutable after creation
- Environment variables for sensitive data
- Input validation on all endpoints

## Database Schema

```javascript
{
  uuid: String (auto-generated, unique),
  empname: String (required),
  empemail: String (required, unique, immutable),
  password: String (hashed, not returned),
  empsalary: Number (required),
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-generated)
}
```

## License

ISC
