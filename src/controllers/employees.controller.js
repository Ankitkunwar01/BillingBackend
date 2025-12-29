const EmployeeService = require('../services/employees.service');

class EmployeesController {
    async getAllEmployees(req, res) {
        try {
            const employees = await EmployeeService.getAllEmployees();
            res.status(200).json(employees);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving employees', error });
        }
    }

    async getEmployeeById(req, res) {
        const { id } = req.params;
        try {
            const employee = await EmployeeService.getEmployeeById(id);
            if (!employee) {
                return res.status(404).json({ message: 'Employee not found' });
            }
            res.status(200).json(employee);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving employee', error });
        }
    }

    async createEmployee(req, res) {
        try {
            console.log('Creating employee with data:', {
                name: req.body.name,
                username: req.body.username,
                email: req.body.email,
                role: req.body.role,
                hasPassword: !!req.body.password
            });
            
            const savedEmployee = await EmployeeService.createEmployee(req.body);
            res.status(201).json(savedEmployee);
        } catch (error) {
            console.error('Error creating employee:', error);
            console.error('Error details:', {
                name: error.name,
                message: error.message,
                code: error.code,
                errors: error.errors
            });
            
            // Handle Mongoose validation errors
            if (error.name === 'ValidationError') {
                const validationErrors = Object.values(error.errors || {}).map(err => err.message).join(', ');
                return res.status(400).json({ 
                    message: 'Validation Error', 
                    error: validationErrors || error.message,
                    details: error.errors 
                });
            }
            // Handle duplicate key errors
            if (error.code === 11000) {
                const field = Object.keys(error.keyPattern || {})[0] || 'field';
                return res.status(400).json({ 
                    message: 'Validation Error', 
                    error: `${field} already exists` 
                });
            }
            // Handle other errors - return the actual error message
            res.status(400).json({ 
                message: 'Error creating employee', 
                error: error.message || 'Unknown error occurred' 
            });
        }
    }

    async updateEmployee(req, res) {
        const { id } = req.params;
        try {
            const updatedEmployee = await EmployeeService.updateEmployee(id, req.body);
            if (!updatedEmployee) {
                return res.status(404).json({ message: 'Employee not found' });
            }
            res.status(200).json(updatedEmployee);
        } catch (error) {
            res.status(400).json({ message: 'Error updating employee', error });
        }
    }

    async deleteEmployee(req, res) {
        const { id } = req.params;
        try {
            const deletedEmployee = await EmployeeService.deleteEmployee(id);
            if (!deletedEmployee) {
                return res.status(404).json({ message: 'Employee not found' });
            }
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ message: 'Error deleting employee', error });
        }
    }
}

module.exports = new EmployeesController();