const ReportService = require('../services/reports.service');

class ReportsController {
    async getAllReports(req, res) {
        try {
            const reports = await ReportService.getAllReports();
            res.status(200).json(reports);
        } catch (error) {
            res.status(500).json({ message: 'Error fetching reports', error });
        }
    }

    async getReportById(req, res) {
        const { id } = req.params;
        try {
            const report = await ReportService.getReportById(id);
            if (!report) {
                return res.status(404).json({ message: 'Report not found' });
            }
            res.status(200).json(report);
        } catch (error) {
            res.status(500).json({ message: 'Error fetching report', error });
        }
    }

    async createReport(req, res) {
        try {
            const savedReport = await ReportService.createReport(req.body);
            res.status(201).json(savedReport);
        } catch (error) {
            res.status(400).json({ message: 'Error creating report', error });
        }
    }

    async updateReport(req, res) {
        const { id } = req.params;
        try {
            const updatedReport = await ReportService.updateReport(id, req.body);
            if (!updatedReport) {
                return res.status(404).json({ message: 'Report not found' });
            }
            res.status(200).json(updatedReport);
        } catch (error) {
            res.status(400).json({ message: 'Error updating report', error });
        }
    }

    async deleteReport(req, res) {
        const { id } = req.params;
        try {
            const deletedReport = await ReportService.deleteReport(id);
            if (!deletedReport) {
                return res.status(404).json({ message: 'Report not found' });
            }
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ message: 'Error deleting report', error });
        }
    }
}

module.exports = new ReportsController();