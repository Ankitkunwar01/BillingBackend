const mongoose = require('mongoose');
const Table = require('../models/table.model');
const connectDB = require('../config/db');

async function createTables() {
  try {
    // Connect to database
    await connectDB();
    
    // Check existing tables
    const existingTables = await Table.find({});
    console.log(`Found ${existingTables.length} existing tables`);
    
    // Create 10 new tables
    const tablesToCreate = [];
    let maxTableNumber = 0;
    
    // Find the highest existing table number
    existingTables.forEach(table => {
      const tableNum = parseInt(table.id.replace('T', ''));
      if (!isNaN(tableNum) && tableNum > maxTableNumber) {
        maxTableNumber = tableNum;
      }
    });
    
    // Create 10 new tables
    for (let i = 1; i <= 10; i++) {
      const tableNumber = maxTableNumber + i;
      const tableName = `Table ${tableNumber}`;
      const tableId = `T${tableNumber}`;
      
      // Check if table already exists
      const existingTable = await Table.findOne({ id: tableId });
      if (existingTable) {
        console.log(`Table ${tableId} already exists, skipping...`);
        continue;
      }
      
      const tableData = {
        id: tableId,
        name: tableName,
        status: 'available'
      };
      
      tablesToCreate.push(tableData);
    }
    
    // Insert all tables
    const createdTables = [];
    for (const tableData of tablesToCreate) {
      const table = new Table(tableData);
      const savedTable = await table.save();
      createdTables.push(savedTable);
      console.log(`Created table: ${savedTable.id} - ${savedTable.name}`);
    }
    
    console.log(`Successfully created ${createdTables.length} tables`);
    
    // Display all tables
    const allTables = await Table.find({});
    console.log(`\nTotal tables in database: ${allTables.length}`);
    allTables.forEach(table => {
      console.log(`- ${table.id}: ${table.name} (${table.status})`);
    });
    
    process.exit(0);
  } catch (error) {
    console.error('Error creating tables:', error);
    process.exit(1);
  }
}

createTables();