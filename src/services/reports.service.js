const Report = require('../models/report.model');

class ReportService {
    async createReport(reportData) {
        // Validate required fields
        const { reportType, data, period } = reportData;
        if (!reportType || !data || !period) {
            throw new Error('Missing required fields: reportType, data, period');
        }
        
        const report = new Report(reportData);
        return await report.save();
    }

    async getAllReports() {
        return await Report.find().sort({ createdAt: -1 });
    }

    async getReportById(reportId) {
        return await Report.findById(reportId);
    }

    async updateReport(reportId, updateData) {
        return await Report.findByIdAndUpdate(reportId, updateData, { new: true, runValidators: true });
    }

    async deleteReport(reportId) {
        return await Report.findByIdAndDelete(reportId);
    }
}

module.exports = new ReportService();