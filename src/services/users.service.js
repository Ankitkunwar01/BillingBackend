const User = require('../models/user.model');
const bcrypt = require('bcryptjs');

class UserService {
    async createUser(userData) {
        // Validate required fields
        const { id, username, password, email, name } = userData;
        if (!id || !username || !password || !email) {
            throw new Error('Missing required fields: id, username, password, email');
        }
        
        // Hash password
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        userData.password = hashedPassword;
        
        const user = new User(userData);
        return await user.save();
    }

    async getAllUsers() {
        return await User.find().sort({ createdAt: -1 });
    }

    async getUserById(userId) {
        // Try to find by id field first, then by _id
        let user = await User.findOne({ id: userId });
        if (!user) {
            user = await User.findById(userId);
        }
        return user;
    }

    async updateUser(userId, updateData) {
        // Try to update by id field first, then by _id
        let user = await User.findOneAndUpdate({ id: userId }, updateData, { new: true, runValidators: true });
        if (!user) {
            user = await User.findByIdAndUpdate(userId, updateData, { new: true, runValidators: true });
        }
        return user;
    }

    async deleteUser(userId) {
        // Try to delete by id field first, then by _id
        let user = await User.findOneAndDelete({ id: userId });
        if (!user) {
            user = await User.findByIdAndDelete(userId);
        }
        return user;
    }
    
    async authenticateUser(username, password) {
        // Find user by username
        const user = await User.findOne({ username });
        if (!user) {
            throw new Error('User not found');
        }
        
        // Compare passwords
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            throw new Error('Invalid password');
        }
        
        return user;
    }
}

module.exports = new UserService();