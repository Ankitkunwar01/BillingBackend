const User = require('../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

class AuthController {
    async register(req, res) {
        try {
            const { username, password, email, name } = req.body;
            
            if (!username || !password) {
                return res.status(400).json({ message: 'Username and password are required' });
            }

            // Check if user already exists
            const existingUser = await User.findOne({ username });
            if (existingUser) {
                return res.status(400).json({ message: 'Username already exists' });
            }

            const hashedPassword = await bcrypt.hash(password, 10);
            const newUser = new User({ 
                id: `U${Date.now()}${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
                username, 
                password: hashedPassword,
                email: email || '',
                name: name || username
            });
            await newUser.save();
            
            // Generate token for immediate login
            const jwtSecret = process.env.JWT_SECRET || 'dev_jwt_secret_change_me';
            const token = jwt.sign({ id: newUser._id }, jwtSecret, { expiresIn: '8h' });
            
            res.status(201).json({ 
                message: 'User registered successfully',
                token,
                user: {
                    id: newUser.id,
                    username: newUser.username,
                    email: newUser.email,
                    name: newUser.name || newUser.username,
                    role: 'employee',
                    isAdmin: false
                }
            });
        } catch (error) {
            console.error('Registration error:', error);
            if (error.code === 11000) {
                return res.status(400).json({ message: 'Username or email already exists' });
            }
            res.status(500).json({ message: 'Error registering user', error: error.message });
        }
    }

    async login(req, res) {
        try {
            const { username, password } = req.body;
            
            if (!username || !password) {
                return res.status(400).json({ message: 'Username and password are required' });
            }

            const user = await User.findOne({ username });
            if (!user) {
                return res.status(401).json({ message: 'Invalid username or password' });
            }
            
            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                return res.status(401).json({ message: 'Invalid username or password' });
            }

            // Use env JWT_SECRET or a local fallback (set a real secret in production)
            const jwtSecret = process.env.JWT_SECRET || 'dev_jwt_secret_change_me';
            const token = jwt.sign({ id: user._id }, jwtSecret, { expiresIn: '8h' });
            
            res.status(200).json({ 
                token,
                user: {
                    id: user.id,
                    username: user.username,
                    email: user.email || '',
                    name: user.name || user.username,
                    role: username === 'admin' ? 'admin' : 'employee',
                    isAdmin: username === 'admin'
                }
            });
        } catch (error) {
            console.error('Login error:', error);
            res.status(500).json({ message: 'Error logging in', error: error.message });
        }
    }
}

module.exports = new AuthController();