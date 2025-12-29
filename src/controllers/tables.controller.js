const Table = require('../models/table.model');
const tablesService = require('../services/tables.service');

async function getAllTables(req, res, next) {
  try {
    const tables = await tablesService.getAllTables();
    res.json(tables);
  } catch (err) {
    next(err);
  }
}

async function createTable(req, res, next) {
  try {
    const table = await tablesService.createTable(req.body);
    res.status(201).json(table);
  } catch (err) {
    next(err);
  }
}

async function getTableById(req, res, next) {
  try {
    const table = await tablesService.getTableById(req.params.id);
    if (!table) {
      return res.status(404).json({ message: 'Table not found' });
    }
    res.json(table);
  } catch (err) {
    next(err);
  }
}

async function updateTable(req, res, next) {
  try {
    console.log('🔍 updateTable controller called with:', { id: req.params.id, body: req.body });
    // Log the order data specifically
    if (req.body.order) {
      console.log('📝 Order data received in controller:', req.body.order);
      // Check if order data is properly structured
      if (typeof req.body.order === 'object' && req.body.order !== null) {
        console.log('✅ Order data is properly structured in controller');
        // Log specific order properties
        console.log('📋 Order properties:', {
          id: req.body.order.id,
          tableId: req.body.order.tableId,
          lines: req.body.order.lines ? req.body.order.lines.length : 0,
          customer: req.body.order.customer,
          totalAmount: req.body.order.totalAmount
        });
      } else {
        console.warn('⚠️ Order data may not be properly structured in controller:', req.body.order);
      }
    }
    const table = await tablesService.updateTable(req.params.id, req.body);
    if (!table) {
      console.log('❌ Table not found for update:', req.params.id);
      return res.status(404).json({ message: 'Table not found' });
    }
    console.log('✅ Table updated successfully:', table);
    res.json(table);
  } catch (err) {
    console.error('❌ Error in updateTable controller:', err);
    next(err);
  }
}

async function deleteTable(req, res, next) {
  try {
    const table = await tablesService.deleteTable(req.params.id);
    if (!table) {
      return res.status(404).json({ message: 'Table not found' });
    }
    res.json({ message: 'Table deleted successfully' });
  } catch (err) {
    next(err);
  }
}

async function clearOrder(req, res, next) {
  try {
    const id = req.params.id;
    const table = await tablesService.clearTableOrder(id);
    res.json(table);
  } catch (err) {
    next(err);
  }
}

async function updateStatus(req, res, next) {
  try {
    const id = req.params.id;
    const { status } = req.body;
    const table = await tablesService.setTableStatus(id, status);
    res.json(table);
  } catch (err) {
    next(err);
  }
}

// Add controller method for updating merged tables
async function updateMergedTable(req, res, next) {
  try {
    console.log('🔍 updateMergedTable controller called with:', { id: req.params.id, body: req.body });
    const table = await tablesService.updateMergedTable(req.params.id, req.body);
    if (!table) {
      console.log('❌ Merged table not found for update:', req.params.id);
      return res.status(404).json({ message: 'Table not found' });
    }
    console.log('✅ Merged table updated successfully:', table);
    res.json(table);
  } catch (err) {
    console.error('❌ Error in updateMergedTable controller:', err);
    next(err);
  }
}

module.exports = {
  getAllTables,
  createTable,
  getTableById,
  updateTable,
  deleteTable,
  clearOrder,
  updateStatus,
  updateMergedTable, // Add the new method
};