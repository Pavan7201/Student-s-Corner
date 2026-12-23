const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
    try {
        const token = req.header('x-token');

        if (!token) {
            return res.status(401).send('Token not found');
        }

        const jwtSecret = process.env.JWT_SECRET;

        if (!jwtSecret) {
            return res.status(500).send('JWT_SECRET not configured');
        }

        const decoded = jwt.verify(token, jwtSecret);

        req.user = decoded.user;
        next();

    } catch (err) {
        console.error('JWT Authentication Error:', err.message);
        return res.status(401).send('Invalid or expired token');
    }
};