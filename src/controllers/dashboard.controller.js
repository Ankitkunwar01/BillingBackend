const DashboardService = require('../services/dashboard.service');

class DashboardController {
    async getDashboardData(req, res) {
        try {
            const data = await DashboardService.getDashboardData();
            res.status(200).json(data);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving dashboard data', error: error.message });
        }
    }
}

module.exports = new DashboardController();