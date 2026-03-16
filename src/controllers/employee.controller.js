const Employee = require('../models/employee.model');
const bcrypt = require('bcrypt');

// Create Employee
const createEmployee = async (req, res, next) => {
    try {
        const { empname, empemail, password, empsalary } = req.body;

        // Validate required fields
        if (!empname || !empemail || !password || empsalary === undefined) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required: empname, empemail, password, empsalary',
            });
        }

        // Check if email already exists
        const existingEmployee = await Employee.findOne({ empemail });
        if (existingEmployee) {
            return res.status(409).json({
                success: false,
                message: 'Employee with this email already exists',
            });
        }

        // Create new employee
        const employee = new Employee({
            empname,
            empemail,
            password,
            empsalary,
        });

        await employee.save();

        res.status(201).json({
            success: true,
            message: 'Employee created successfully',
            data: employee,
        });
    } catch (error) {
        next(error);
    }
};

// Update Employee
const updateEmployee = async (req, res, next) => {
    try {
        const { uuid } = req.params;
        const { empname, password, empsalary } = req.body;

        // Find employee
        const employee = await Employee.findOne({ uuid });
        if (!employee) {
            return res.status(404).json({
                success: false,
                message: 'Employee not found',
            });
        }

        // Update fields
        if (empname) employee.empname = empname;
        if (empsalary !== undefined) employee.empsalary = empsalary;
        if (password) employee.password = password; // Will be hashed by pre-save hook

        await employee.save();

        res.status(200).json({
            success: true,
            message: 'Employee updated successfully',
            data: employee,
        });
    } catch (error) {
        next(error);
    }
};

// Delete Employee
const deleteEmployee = async (req, res, next) => {
    try {
        const { uuid } = req.params;

        const employee = await Employee.findOneAndDelete({ uuid });

        if (!employee) {
            return res.status(404).json({
                success: false,
                message: 'Employee not found',
            });
        }

        res.status(200).json({
            success: true,
            message: 'Employee deleted successfully',
        });
    } catch (error) {
        next(error);
    }
};

// Get Employees with Pagination, Sorting, and Filtering
const getEmployees = async (req, res, next) => {
    try {
        // Extract query parameters
        const pageSize = parseInt(req.query.pageSize) || 10;
        const pageNumber = parseInt(req.query.pageNumber) || 1;
        const sortColumn = req.query.sortColumn || 'createdAt';
        const sortOrder = req.query.sortOrder === 'asc' ? 1 : -1;

        // Extract filters from request body
        const filters = {};
        if (req.body.empname) {
            filters.empname = { $regex: req.body.empname, $options: 'i' }; // Partial match, case-insensitive
        }
        if (req.body.empemail) {
            filters.empemail = req.body.empemail;
        }
        if (req.body.empsalary !== undefined) {
            filters.empsalary = req.body.empsalary;
        }

        // Calculate skip value for pagination
        const skip = (pageNumber - 1) * pageSize;

        // Build sort object
        const sort = {};
        sort[sortColumn] = sortOrder;

        // Fetch employees with filters, pagination, and sorting
        const employees = await Employee.find(filters)
            .sort(sort)
            .skip(skip)
            .limit(pageSize);

        // Get total count for pagination
        const totalRecords = await Employee.countDocuments(filters);
        const totalPages = Math.ceil(totalRecords / pageSize);

        res.status(200).json({
            success: true,
            data: employees,
            pageNumber,
            pageSize,
            totalRecords,
            totalPages,
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createEmployee,
    updateEmployee,
    deleteEmployee,
    getEmployees,
};
