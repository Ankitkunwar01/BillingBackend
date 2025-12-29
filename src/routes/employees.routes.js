const express = require('express');
const router = express.Router();
const employeesController = require('../controllers/employees.controller');

// Define routes for employee resources
router.post('/', employeesController.createEmployee);
router.get('/', employeesController.getAllEmployees);
router.get('/:id', employeesController.getEmployeeById);
router.put('/:id', employeesController.updateEmployee);
router.delete('/:id', employeesController.deleteEmployee);

module.exports = router;