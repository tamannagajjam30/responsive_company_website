
const express = require('express');
const bcrypt = require('bcrypt');
const db = require('../db');
const jwt = require('jsonwebtoken');
const verifyToken = require('../middleware/auth');

const router = express.Router();
// REGISTER API
router.post('/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Check empty fields
        if (!username || !email || !password) {
            return res.status(400).json({
                message: 'All fields are required'
            });
        }

        // Basic validation
        if (username.trim().length < 3) {
            return res.status(400).json({
                message: 'Username must contain at least 3 characters'
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: 'Password must contain at least 8 characters'
            });
        }

        const cleanUsername = username.trim();
        const cleanEmail = email.trim().toLowerCase();

        // Check if email or username already exists
        const [existingUsers] = await db.promise().query(
            'SELECT id FROM users WHERE email = ? OR username = ?',
            [cleanEmail, cleanUsername]
        );

        if (existingUsers.length > 0) {
            return res.status(409).json({
                message: 'Username or email already exists'
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Insert new user
        await db.promise().query(
            'INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)',
            [cleanUsername, cleanEmail, hashedPassword]
        );

        res.status(201).json({
            message: 'Registration successful!'
        });

    } catch (error) {
        console.error('Registration error:', error);

        res.status(500).json({
            message: 'Server error during registration'
        });
    }
});





// LOGIN API
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check empty fields
        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required'
            });
        }

        const cleanEmail = email.trim().toLowerCase();

        // Find user in database
        const [users] = await db.promise().query(
            'SELECT * FROM users WHERE email = ?',
            [cleanEmail]
        );

        if (users.length === 0) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        const user = users[0];

        // Compare entered password with stored hash
        const isMatch = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!isMatch) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        // Generate JWT token
        const token = jwt.sign(
            {
                id: user.id,
                tokenVersion: user.token_version
            },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        // Store token in HttpOnly cookie
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 60 * 60 * 1000
        });

        res.status(200).json({
            message: 'Login successful!',
            username: user.username
        });

    } catch (error) {
        console.error('Login error:', error);

        res.status(500).json({
            message: 'Server error during login'
        });
    }
});


// PROTECTED PROFILE API
router.get('/me', verifyToken, (req, res) => {
    res.status(200).json({
        message: 'User authenticated successfully',
        user: {
            id: req.user.id,
            username: req.user.username,
            email: req.user.email
        }
    });
});


// LOGOUT API
router.post('/logout', verifyToken, async (req, res) => {
    try {
        // Invalidate previous JWT tokens
        await db.promise().query(
            'UPDATE users SET token_version = token_version + 1 WHERE id = ?',
            [req.user.id]
        );

        // Clear authentication cookie
        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax'
        });

        res.status(200).json({
            message: 'Logout successful!'
        });

    } catch (error) {
        console.error('Logout error:', error);

        res.status(500).json({
            message: 'Server error during logout'
        });
    }
});


module.exports = router;
