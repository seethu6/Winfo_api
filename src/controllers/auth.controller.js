const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Employee = require('../models/employee.model');

/**
 * POST /api/auth/login
 * Body: { empemail, password }
 */
const login = async (req, res, next) => {
    try {
        const { empemail, password } = req.body;

        if (!empemail || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email and password are required',
            });
        }

        // Fetch user including the password field (select: false by default)
        const user = await Employee.findOne({ empemail }).select('+password');
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials',
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials',
            });
        }

        const secret = process.env.JWT_SECRET || 'winfo_jwt_secret_key';
        const token = jwt.sign(
            { uuid: user.uuid, empemail: user.empemail },
            secret,
            { expiresIn: process.env.JWT_EXPIRES_IN || '8h' }
        );

        res.status(200).json({
            success: true,
            message: 'Login successful',
            data: {
                token,
                user: {
                    uuid: user.uuid,
                    empname: user.empname,
                    empemail: user.empemail,
                },
            },
        });
    } catch (error) {
        next(error);
    }
};

module.exports = { login };
