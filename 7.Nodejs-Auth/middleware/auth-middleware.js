const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers["authorization"];
    console.log("Authorization Header:", authHeader);

    const token = authHeader && authHeader.split(" ")[1]; // Expected format: Bearer <token>

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Access denied. No token provided. Please log in to continue."
        });
    }

    try {
        // Verify token
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET_KEY);
        console.log("Decoded Token Info:", decodedToken);

        // Attach user info to request
        req.userInfo = decodedToken;

        // Continue to the next middleware
        next();
    } catch (error) {
        console.error("Token verification failed:", error.message);
        return res.status(403).json({
            success: false,
            message: "Invalid or expired token. Please log in again."
        });
    }
};

module.exports = authMiddleware;
