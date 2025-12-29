const Credit = require('../models/credit.model');

class CreditService {
    async createCredit(creditData) {
        // Validate required fields
        const { customerName, amount, dueDate } = creditData;
        if (!customerName || !amount || !dueDate) {
            throw new Error('Missing required fields: customerName, amount, dueDate');
        }
        
        const credit = new Credit(creditData);
        const savedCredit = await credit.save();
        console.log('✅ Credit saved to database:', savedCredit);
        return savedCredit;
    }

    async getAllCredits() {
        return await Credit.find().sort({ createdAt: -1 });
    }

    async getCreditById(creditId) {
        return await Credit.findById(creditId);
    }
    
    async getCreditByCreditId(creditId) {
        // Find credit by the creditId field (not MongoDB _id)
        return await Credit.findOne({ creditId: creditId });
    }

    async updateCredit(creditId, updateData) {
        console.log('🔄 Updating credit with ID:', creditId, 'Data:', updateData);
        const updated = await Credit.findByIdAndUpdate(creditId, updateData, { new: true, runValidators: true });
        console.log('✅ Credit updated in database:', updated);
        return updated;
    }
    
    async updateCreditByField(creditId, updateData) {
        // Update credit by the creditId field (not MongoDB _id)
        console.log('🔄 Updating credit by creditId field:', creditId, 'Data:', updateData);
        
        // First, find the credit to see if it exists
        const existingCredit = await Credit.findOne({ creditId: creditId });
        console.log('🔍 Found existing credit:', existingCredit);
        
        if (!existingCredit) {
            console.error('❌ Credit not found with creditId:', creditId);
            return null;
        }
        
        const updated = await Credit.findOneAndUpdate(
            { creditId: creditId },
            { $set: updateData },
            { new: true, runValidators: true }
        );
        
        console.log('✅ Credit updated in database:', updated);
        console.log('📊 Updated fields - Status:', updated.status, 'PaymentMethod:', updated.paymentMethod);
        
        // Verify the update by fetching again
        const verified = await Credit.findOne({ creditId: creditId });
        console.log('✔️ Verified update in database:', verified);
        
        return updated;
    }

    async deleteCredit(creditId) {
        console.log('🗑️ Attempting to delete credit with MongoDB _id:', creditId);
        const deleted = await Credit.findByIdAndDelete(creditId);
        if (deleted) {
            console.log('✅ Successfully deleted credit from database:', deleted);
        } else {
            console.log('❌ Credit not found with _id:', creditId);
        }
        return deleted;
    }
    
    async deleteCreditByCreditId(creditId) {
        console.log('🗑️ Attempting to delete credit by creditId field:', creditId);
        const deleted = await Credit.findOneAndDelete({ creditId: creditId });
        if (deleted) {
            console.log('✅ Successfully deleted credit from database by creditId:', deleted);
        } else {
            console.log('❌ Credit not found with creditId:', creditId);
        }
        return deleted;
    }
}

module.exports = new CreditService();