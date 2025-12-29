const mongoose = require('mongoose');
const Table = require('../models/table.model');

class TableService {
    async createTable(tableData) {
        try {
            // Validate input
            if (!tableData || typeof tableData !== 'object') {
                throw new Error('Invalid table data provided');
            }
            
            // Validate required fields
            if (!tableData.name) {
                throw new Error('Table name is required');
            }
            
            // Validate status if provided
            if (tableData.status && !['available', 'booked'].includes(tableData.status)) {
                throw new Error('Invalid table status. Must be "available" or "booked"');
            }
            
            // If no id is provided, generate one based on the highest existing table number.
            // Use a small retry loop to reduce race-condition duplicate-key errors.
            if (!tableData.id) {
                const allTables = await Table.find({});
                let maxTableNumber = 0;

                allTables.forEach(table => {
                    if (table && table.id) {
                        const tableNum = parseInt(String(table.id).replace('T', ''), 10);
                        if (!isNaN(tableNum) && tableNum > maxTableNumber) {
                            maxTableNumber = tableNum;
                        }
                    }
                });

                // Try saving with incremented ids if a duplicate error occurs (simple retry)
                const maxRetries = 5;
                let attempt = 0;
                let savedTable = null;

                while (attempt < maxRetries) {
                    const candidateId = `T${maxTableNumber + 1 + attempt}`;
                    tableData.id = candidateId;
                    try {
                        const table = new Table(tableData);
                        savedTable = await table.save();
                        // saved successfully, break the loop
                        break;
                    } catch (err) {
                        // If duplicate key error, increment and retry; otherwise rethrow
                        if (err && err.code === 11000) {
                            attempt += 1;
                            // continue to next candidate id
                            continue;
                        }
                        throw err;
                    }
                }

                if (!savedTable) {
                    throw new Error('Failed to create table after multiple attempts due to duplicate ids');
                }

                // Return the saved table transformed to plain object
                const transformedTable = savedTable.toObject ? savedTable.toObject() : savedTable;
                return transformedTable;
            }
            
            // Ensure status defaults to available if not provided
            if (!tableData.status) {
                tableData.status = 'available';
            }
            
            // If we reached here it means caller provided `id` and we didn't early-return.
            const table = new Table(tableData);
            const savedTable = await table.save();
            return savedTable.toObject ? savedTable.toObject() : savedTable;
        } catch (error) {
            console.error('Error creating table in service:', error);
            throw error;
        }
    }

    async getAllTables() {
        try {
            const tables = await Table.find();
            // Transform all tables to ensure they have the correct id field
            return tables.map(table => {
                const transformedTable = table.toObject ? table.toObject() : table;
                if (transformedTable._id && !transformedTable.id) {
                    transformedTable.id = transformedTable._id.toString();
                }
                return transformedTable;
            });
        } catch (error) {
            console.error('Error getting all tables in service:', error);
            throw error;
        }
    }

    async getTableById(tableId) {
        try {
            // Try to find by id field first, then by _id
            let table = await Table.findOne({ id: tableId });
            if (!table && mongoose.Types.ObjectId.isValid(tableId)) {
                table = await Table.findById(tableId);
            }
            
            if (table) {
                // Transform the table to ensure it has the correct id field
                const transformedTable = table.toObject ? table.toObject() : table;
                if (transformedTable._id && !transformedTable.id) {
                    transformedTable.id = transformedTable._id.toString();
                }
                return transformedTable;
            }
            
            return table;
        } catch (error) {
            console.error('Error getting table by id in service:', error);
            throw error;
        }
    }

    async updateTable(tableId, tableData) {
        try {
            console.log('🔍 updateTable service called with:', { tableId, tableData });
            
            // Special handling for mergedTableIds to ensure proper array updates
            let updateData = { ...tableData };
            if (tableData.mergedTableIds !== undefined) {
                // Ensure mergedTableIds is properly handled as an array
                if (Array.isArray(tableData.mergedTableIds)) {
                    updateData.mergedTableIds = tableData.mergedTableIds;
                } else if (tableData.mergedTableIds === null) {
                    updateData.mergedTableIds = undefined;
                } else {
                    updateData.mergedTableIds = [tableData.mergedTableIds];
                }
                console.log('🔧 Processed mergedTableIds for update:', updateData.mergedTableIds);
            }
            
            // Special handling for orders - preserve the order as it is
            if (tableData.order !== undefined) {
                // Simply preserve the order as it is, don't modify mergedTableIds based on order
                console.log('🔧 Processed order for update:', updateData.order);
                // Make sure the order is properly structured
                if (updateData.order && typeof updateData.order === 'object') {
                    console.log('✅ Order data is properly structured');
                    // Log specific order properties
                    console.log('📋 Order properties in service:', {
                        id: updateData.order.id,
                        tableId: updateData.order.tableId,
                        lines: updateData.order.lines ? updateData.order.lines.length : 0,
                        customer: updateData.order.customer,
                        totalAmount: updateData.order.totalAmount
                    });
                } else {
                    console.warn('⚠️ Order data may not be properly structured:', updateData.order);
                }
            }
            
            console.log('🔧 Final updateData:', updateData);
            
            // Try to update by id field first, then by _id
            console.log('🔄 Attempting findOneAndUpdate with filter:', { id: tableId });
            console.log('🔄 Attempting findOneAndUpdate with update data:', updateData);
            let table = await Table.findOneAndUpdate({ id: tableId }, updateData, { new: true, runValidators: true });
            console.log(' findOneAndUpdate result:', table);
            
            // If findOneAndUpdate didn't work, try findByIdAndUpdate
            if (!table && mongoose.Types.ObjectId.isValid(tableId)) {
                console.log('🔄 Attempting findByIdAndUpdate with filter:', tableId);
                console.log('🔄 Attempting findByIdAndUpdate with update data:', updateData);
                table = await Table.findByIdAndUpdate(tableId, updateData, { new: true, runValidators: true });
                console.log(' findByIdAndUpdate result:', table);
            }
            
            if (table) {
                // Transform the table to ensure it has the correct id field
                const transformedTable = table.toObject ? table.toObject() : table;
                if (transformedTable._id && !transformedTable.id) {
                    transformedTable.id = transformedTable._id.toString();
                }
                console.log('✅ Table updated successfully:', transformedTable);
                // Check if order was properly saved
                if (transformedTable.order) {
                    console.log('✅ Order successfully saved to table:', transformedTable.order);
                    // Log specific order properties after save
                    console.log('📋 Saved order properties:', {
                        id: transformedTable.order.id,
                        tableId: transformedTable.order.tableId,
                        lines: transformedTable.order.lines ? transformedTable.order.lines.length : 0,
                        customer: transformedTable.order.customer,
                        totalAmount: transformedTable.order.totalAmount
                    });
                } else {
                    console.warn('⚠️ Order may not have been saved to table');
                }
                return transformedTable;
            }
            
            console.log('❌ Table not found for update:', tableId);
            return table;
        } catch (error) {
            console.error('Error updating table in service:', error);
            throw error;
        }
    }

    async deleteTable(tableId) {
        try {
            // Try to delete by id field first, then by _id
            let table = await Table.findOneAndDelete({ id: tableId });
            if (!table && mongoose.Types.ObjectId.isValid(tableId)) {
                table = await Table.findByIdAndDelete(tableId);
            }
            return table;
        } catch (error) {
            console.error('Error deleting table in service:', error);
            throw error;
        }
    }

    async setTableStatus(tableId, status) {
        const table = await Table.findById(tableId);
        if (!table) throw new Error('Table not found');
        table.status = status;
        await table.save();
        return table;
    }

    // Add the missing clearTableOrder method
    async clearTableOrder(tableId) {
        const table = await Table.findOne({ id: tableId });
        if (!table) throw new Error('Table not found');
        table.order = undefined;
        // Don't change status here - that should be handled separately
        await table.save();
        return table;
    }
    
    // Add method to properly handle merged table updates
    async updateMergedTable(tableId, updateData) {
        try {
            console.log('🔍 updateMergedTable service called with:', { tableId, updateData });
            
            // For merged tables, we want to preserve certain fields
            const table = await Table.findOne({ id: tableId });
            if (!table) {
                console.log('❌ Merged table not found:', tableId);
                return null;
            }
            
            // Preserve the merged status but update other fields
            const mergedUpdateData = {
                ...updateData,
                // Allow status to be explicitly set, otherwise preserve existing status
                status: updateData.status !== undefined ? updateData.status : table.status,
                // Allow customer to be explicitly set, otherwise preserve existing customer
                customer: updateData.customer !== undefined ? updateData.customer : table.customer,
                // Preserve the original order unless explicitly updated
                order: updateData.order !== undefined ? updateData.order : table.order,
                // Preserve mergedTableIds unless explicitly updated
                mergedTableIds: updateData.mergedTableIds !== undefined ? updateData.mergedTableIds : table.mergedTableIds,
            };
            
            console.log('🔧 Final merged table updateData:', mergedUpdateData);
            
            // Update the table
            Object.assign(table, mergedUpdateData);
            const savedTable = await table.save();
            
            // Transform the table to ensure it has the correct id field
            const transformedTable = savedTable.toObject ? savedTable.toObject() : savedTable;
            if (transformedTable._id && !transformedTable.id) {
                transformedTable.id = transformedTable._id.toString();
            }
            
            console.log('✅ Merged table updated successfully:', transformedTable);
            return transformedTable;
        } catch (error) {
            console.error('Error updating merged table in service:', error);
            throw error;
        }
    }
}

module.exports = new TableService();