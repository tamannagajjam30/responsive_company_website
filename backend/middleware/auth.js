
const jwt = require('jsonwebtoken');
const db = require('../db');

const verifyToken = async (req, res, next) => {
    try {
        // Get token from HttpOnly cookie
        const token = req.cookies.token;

        if (!token) {
            return res.status(401).json({
                message: 'Please login first'
            });
        }

        // Verify JWT
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Check whether the user's session is still valid
        const [users] = await db.promise().query(
            'SELECT id, username, email, token_version FROM users WHERE id = ?',
            [decoded.id]
        );

        if (
            users.length === 0 ||
            users[0].token_version !== decoded.tokenVersion
        ) {
            return res.status(401).json({
                message: 'Session expired. Please login again'
            });
        }

        // Make user details available to protected routes
        req.user = users[0];

        next();

    } catch (error) {
        return res.status(401).json({
            message: 'Invalid or expired session. Please login again'
        });
    }
};

module.exports = verifyToken;
