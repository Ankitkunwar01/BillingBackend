const Employee = require('../models/employee.model');
const User = require('../models/user.model');
const bcrypt = require('bcryptjs');

class EmployeeService {
    async createEmployee(employeeData) {
        // Validate required fields with detailed error messages
        const { id, name, username, email, role, password } = employeeData;
        
        const missingFields = [];
        if (!id) missingFields.push('id');
        if (!name || !name.trim()) missingFields.push('name');
        if (!username || !username.trim()) missingFields.push('username');
        if (!email || !email.trim()) missingFields.push('email');
        if (!role || !role.trim()) missingFields.push('role');
        
        if (missingFields.length > 0) {
            throw new Error(`Missing required fields: ${missingFields.join(', ')}`);
        }
        
        // Trim all string fields
        const trimmedName = name.trim();
        const trimmedUsername = username.trim().toLowerCase();
        const trimmedEmail = email.trim().toLowerCase();
        const trimmedRole = role.trim();
        
        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(trimmedEmail)) {
            throw new Error('Invalid email format');
        }
        
        // Check if username already exists in User collection
        const existingUser = await User.findOne({ username: trimmedUsername });
        if (existingUser) {
            throw new Error('Username already exists');
        }
        
        // Check if username already exists in Employee collection
        const existingEmployee = await Employee.findOne({ username: trimmedUsername });
        if (existingEmployee) {
            throw new Error('Employee with this username already exists');
        }
        
        // Check if email already exists in User collection
        const existingUserByEmail = await User.findOne({ email: trimmedEmail });
        if (existingUserByEmail) {
            throw new Error('Email already exists');
        }
        
        // Check if email already exists in Employee collection
        const existingEmployeeByEmail = await Employee.findOne({ email: trimmedEmail });
        if (existingEmployeeByEmail) {
            throw new Error('Employee with this email already exists');
        }
        
        // Create employee record
        const employee = new Employee({
            id: id,
            name: trimmedName,
            username: trimmedUsername,
            email: trimmedEmail,
            role: trimmedRole,
            isActive: employeeData.isActive !== undefined ? employeeData.isActive : true,
            discountLimit: employeeData.discountLimit || 0,
            permissions: employeeData.permissions || []
        });
        
        try {
            await employee.save();
        } catch (saveError) {
            if (saveError.name === 'ValidationError') {
                const validationErrors = Object.values(saveError.errors || {}).map(err => err.message).join(', ');
                throw new Error(`Validation failed: ${validationErrors}`);
            }
            if (saveError.code === 11000) {
                const field = Object.keys(saveError.keyPattern || {})[0] || 'field';
                throw new Error(`${field} already exists`);
            }
            throw new Error(`Failed to save employee: ${saveError.message}`);
        }
        
        // Also create a user account so they can login
        // If password is provided, use it; otherwise generate a default password
        const userPassword = password && password.trim() ? password.trim() : 'password123';
        
        // Validate password length
        if (userPassword.length < 6) {
            await Employee.findByIdAndDelete(employee._id);
            throw new Error('Password must be at least 6 characters long');
        }
        
        const hashedPassword = await bcrypt.hash(userPassword, 10);
        
        const user = new User({
            id: `U${Date.now()}${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
            username: trimmedUsername,
            email: trimmedEmail,
            name: trimmedName,
            password: hashedPassword
        });
        
        try {
            await user.save();
        } catch (userError) {
            // If user creation fails, rollback employee creation
            await Employee.findByIdAndDelete(employee._id);
            if (userError.name === 'ValidationError') {
                const validationErrors = Object.values(userError.errors || {}).map(err => err.message).join(', ');
                throw new Error(`Failed to create user account: ${validationErrors}`);
            }
            if (userError.code === 11000) {
                const field = Object.keys(userError.keyPattern || {})[0] || 'field';
                throw new Error(`Failed to create user account: ${field} already exists`);
            }
            throw new Error(`Failed to create user account: ${userError.message}`);
        }
        
        return employee;
    }

    async getAllEmployees() {
        return await Employee.find().sort({ createdAt: -1 });
    }

    async getEmployeeById(employeeId) {
        // Try to find by id field first, then by _id
        let employee = await Employee.findOne({ id: employeeId });
        if (!employee) {
            employee = await Employee.findById(employeeId);
        }
        return employee;
    }

    async updateEmployee(employeeId, updateData) {
        // Try to update by id field first, then by _id
        let employee = await Employee.findOneAndUpdate({ id: employeeId }, updateData, { new: true, runValidators: true });
        if (!employee) {
            employee = await Employee.findByIdAndUpdate(employeeId, updateData, { new: true, runValidators: true });
        }
        return employee;
    }

    async deleteEmployee(employeeId) {
        // Find employee first to get username
        let employee = await Employee.findOne({ id: employeeId });
        if (!employee) {
            employee = await Employee.findById(employeeId);
        }
        if (!employee) {
            return null;
        }
        
        // Don't allow deleting admin user
        if (employee.username === 'admin') {
            throw new Error('Cannot delete admin user');
        }
        
        // Delete employee record
        await Employee.findOneAndDelete({ id: employeeId });
        if (!employee) {
            await Employee.findByIdAndDelete(employeeId);
        }
        
        // Also delete the associated user account
        await User.findOneAndDelete({ username: employee.username });
        
        return employee;
    }
}

module.exports = new EmployeeService();