const Setting = require('../models/setting.model');

class SettingsController {
    async createSetting(req, res) {
        try {
            const setting = new Setting(req.body);
            await setting.save();
            res.status(201).json(setting);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    async getSettings(req, res) {
        try {
            const settings = await Setting.find();
            res.status(200).json(settings);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    async getSettingsByCategory(req, res) {
        try {
            const { category } = req.params;
            const settings = await Setting.find({ category });
            res.status(200).json(settings);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    async getSettingById(req, res) {
        try {
            const setting = await Setting.findById(req.params.id);
            if (!setting) {
                return res.status(404).json({ message: 'Setting not found' });
            }
            res.status(200).json(setting);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    async updateSetting(req, res) {
        try {
            const setting = await Setting.findByIdAndUpdate(req.params.id, req.body, { new: true });
            if (!setting) {
                return res.status(404).json({ message: 'Setting not found' });
            }
            res.status(200).json(setting);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    async updateSettingsByCategory(req, res) {
        try {
            const { category } = req.params;
            const updates = req.body;
            
            // Update each setting in the category
            const updatedSettings = [];
            for (const [key, value] of Object.entries(updates)) {
                const setting = await Setting.findOneAndUpdate(
                    { key, category },
                    { value },
                    { new: true, upsert: true }
                );
                updatedSettings.push(setting);
            }
            
            res.status(200).json(updatedSettings);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    async deleteSetting(req, res) {
        try {
            const setting = await Setting.findByIdAndDelete(req.params.id);
            if (!setting) {
                return res.status(404).json({ message: 'Setting not found' });
            }
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
}

module.exports = new SettingsController();