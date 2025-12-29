const Setting = require('../models/setting.model');

class SettingsService {
    async createSetting(settingData) {
        const setting = new Setting(settingData);
        return await setting.save();
    }

    async getAllSettings() {
        return await Setting.find();
    }

    async getSettingsByCategory(category) {
        return await Setting.find({ category });
    }

    async getSettingById(id) {
        return await Setting.findById(id);
    }

    async updateSetting(id, settingData) {
        return await Setting.findByIdAndUpdate(id, settingData, { new: true });
    }

    async updateSettingsByCategory(category, updates) {
        const updatedSettings = [];
        for (const [key, value] of Object.entries(updates)) {
            const setting = await Setting.findOneAndUpdate(
                { key, category },
                { value },
                { new: true, upsert: true }
            );
            updatedSettings.push(setting);
        }
        return updatedSettings;
    }

    async deleteSetting(id) {
        return await Setting.findByIdAndDelete(id);
    }
}

module.exports = new SettingsService();