const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const { v4: uuidv4 } = require('uuid');

const employeeSchema = new mongoose.Schema(
    {
        uuid: {
            type: String,
            default: uuidv4,
            unique: true,
            required: true,
        },
        empname: {
            type: String,
            required: [true, 'Employee name is required'],
            trim: true,
        },
        empemail: {
            type: String,
            required: [true, 'Employee email is required'],
            unique: true,
            immutable: true,
            trim: true,
            lowercase: true,
        },
        password: {
            type: String,
            required: [true, 'Password is required'],
            select: false, // Don't return password by default
        },
        empsalary: {
            type: Number,
            required: [true, 'Employee salary is required'],
        },
    },
    {
        timestamps: true,
    }
);

// Hash password before saving
employeeSchema.pre('save', async function () {
    if (!this.isModified('password')) {
        return;
    }

    const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS) || 10;
    this.password = await bcrypt.hash(this.password, saltRounds);
});

// Method to compare passwords
employeeSchema.methods.comparePassword = async function (candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

// Ensure password is not returned in JSON responses
employeeSchema.methods.toJSON = function () {
    const obj = this.toObject();
    delete obj.password;
    delete obj.__v;
    return obj;
};

module.exports = mongoose.model('Employee', employeeSchema);
