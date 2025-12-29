const mongoose = require('mongoose');
const Setting = require('../models/setting.model');
const connectDB = require('../config/db');

const defaultSettings = [
  // Business Profile Settings
  { key: 'name', value: 'Sunrise Cafe', category: 'businessProfile', description: 'Business name' },
  { key: 'address', value: '123 Main St', category: 'businessProfile', description: 'Business address' },
  { key: 'phone', value: '(555) 010-1234', category: 'businessProfile', description: 'Business phone number' },
  
  // Defaults Settings
  { key: 'taxRate', value: '13', category: 'defaults', description: 'Default tax rate percentage' },
  { key: 'panNumber', value: '', category: 'defaults', description: 'Business PAN number' },
  
  // Printers & Receipts Settings
  { key: 'printer', value: 'Default System Printer', category: 'printersReceipts', description: 'Default printer' },
  { key: 'paperSize', value: '80mm', category: 'printersReceipts', description: 'Default paper size' },
  { key: 'receiptCopyCount', value: '1', category: 'printersReceipts', description: 'Number of receipt copies to print' },
];

const createDefaultSettings = async () => {
  try {
    // Connect to database
    await connectDB();
    
    // Check if settings already exist
    const existingSettings = await Setting.find();
    
    if (existingSettings.length === 0) {
      // Create default settings
      for (const setting of defaultSettings) {
        const newSetting = new Setting(setting);
        await newSetting.save();
        console.log(`Created setting: ${setting.key} = ${setting.value}`);
      }
      console.log('Default settings created successfully!');
    } else {
      console.log('Settings already exist. Skipping creation.');
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error creating default settings:', error);
    process.exit(1);
  }
};

createDefaultSettings();