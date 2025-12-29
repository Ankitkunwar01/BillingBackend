const DashboardModel = require('../models/dashboard.model');

class DashboardService {
    async getDashboardData() {
        try {
            // Logic to fetch dashboard data
            const data = await DashboardModel.find({});
            return data;
        } catch (error) {
            throw new Error('Error fetching dashboard data: ' + error.message);
        }
    }

    async updateDashboardData(id, updateData) {
        try {
            // Logic to update dashboard data
            const updatedData = await DashboardModel.findByIdAndUpdate(id, updateData, { new: true });
            return updatedData;
        } catch (error) {
            throw new Error('Error updating dashboard data: ' + error.message);
        }
    }

    async deleteDashboardData(id) {
        try {
            // Logic to delete dashboard data
            await DashboardModel.findByIdAndDelete(id);
            return { message: 'Dashboard data deleted successfully' };
        } catch (error) {
            throw new Error('Error deleting dashboard data: ' + error.message);
        }
    }
}

module.exports = new DashboardService();