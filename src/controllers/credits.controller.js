const CreditService = require('../services/credits.service');

class CreditsController {
    async createCredit(req, res) {
        try {
            console.log('💳 Creating credit with data:', req.body);
            const credit = await CreditService.createCredit(req.body);
            console.log('✅ Credit created successfully:', credit);
            res.status(201).json(credit);
        } catch (error) {
            console.error('❌ Error creating credit:', error.message);
            res.status(400).json({ message: error.message });
        }
    }

    async getCredits(req, res) {
        try {
            const credits = await CreditService.getAllCredits();
            console.log(`📋 Retrieved ${credits.length} credits from database`);
            res.status(200).json(credits);
        } catch (error) {
            console.error('❌ Error fetching credits:', error.message);
            res.status(500).json({ message: error.message });
        }
    }

    async getCreditById(req, res) {
        try {
            const credit = await CreditService.getCreditById(req.params.id);
            if (!credit) {
                return res.status(404).json({ message: 'Credit not found' });
            }
            res.status(200).json(credit);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
    
    async getCreditByCreditId(req, res) {
        try {
            const credit = await CreditService.getCreditByCreditId(req.params.creditId);
            if (!credit) {
                return res.status(404).json({ message: 'Credit not found' });
            }
            res.status(200).json(credit);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    async updateCredit(req, res) {
        try {
            const credit = await CreditService.updateCredit(req.params.id, req.body);
            if (!credit) {
                return res.status(404).json({ message: 'Credit not found' });
            }
            res.status(200).json(credit);
        } catch (error) {
            console.error('❌ Error updating credit:', error.message);
            res.status(400).json({ message: error.message });
        }
    }
    
    async updateCreditByField(req, res) {
        try {
            const credit = await CreditService.updateCreditByField(req.params.creditId, req.body);
            if (!credit) {
                return res.status(404).json({ message: 'Credit not found' });
            }
            res.status(200).json(credit);
        } catch (error) {
            console.error('❌ Error updating credit by field:', error.message);
            res.status(400).json({ message: error.message });
        }
    }

    async deleteCredit(req, res) {
        try {
            console.log('📝 DELETE request received for credit ID:', req.params.id);
            const credit = await CreditService.deleteCredit(req.params.id);
            if (!credit) {
                console.log('⚠️ Credit not found for deletion:', req.params.id);
                return res.status(404).json({ message: 'Credit not found' });
            }
            console.log('✅ Credit deleted successfully, sending 204 response');
            res.status(204).send();
        } catch (error) {
            console.error('❌ Error in deleteCredit controller:', error);
            res.status(500).json({ message: error.message });
        }
    }
    
    async deleteCreditByCreditId(req, res) {
        try {
            console.log('📝 DELETE request received for creditId:', req.params.creditId);
            const credit = await CreditService.deleteCreditByCreditId(req.params.creditId);
            if (!credit) {
                console.log('⚠️ Credit not found for deletion with creditId:', req.params.creditId);
                return res.status(404).json({ message: 'Credit not found' });
            }
            console.log('✅ Credit deleted successfully by creditId, sending 204 response');
            res.status(204).send();
        } catch (error) {
            console.error('❌ Error in deleteCreditByCreditId controller:', error);
            res.status(500).json({ message: error.message });
        }
    }
}

module.exports = new CreditsController();