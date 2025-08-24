// const { verifyToken } = require("../utils/jwt");
// const { getUserById } = require("../models/user");
// const logger = require("../utils/logger");

// /**
//  * Middleware to authenticate JWT tokens
//  */
// const authenticateToken = async (req, res, next) => {
// 	try {
// 		const authHeader = req.headers["authorization"];

// 		const decoded = verifyToken(authHeader);

// 		if (!authHeader) {
// 			return res.status(401).json({ error: "Access token required" });
// 		}

// 		const user = await getUserById(decoded.userId);
// 		if (!user) {
// 			return res.status(401).json({ error: "User not found" });
// 		}

// 		req.user = user;
// 		next();
// 	} catch (error) {
// 		logger.critical("Authentication error:", error.message);
// 		return res.status(403).json({ error: "Invalid or expired token" });
// 	}
// };

// /**
//  * Middleware to optionally authenticate tokens (for endpoints that work with/without auth)
//  */
// const optionalAuth = async (req, res, next) => {
// 	try {
// 		const authHeader = req.headers["authorization"];

// 		if (authHeader) {
// 			const decoded = verifyToken(authHeader);
// 			const user = await getUserById(decoded.userId);
// 			if (user) {
// 				req.user = user;
// 			}
// 		}

// 		next();
// 	} catch (error) {
// 		// Ignore auth errors for optional auth
// 		next();
// 	}
// };

// module.exports = {
// 	authenticateToken,
// 	optionalAuth,
// };







const { verifyToken } = require("../utils/jwt");
const { getUserById } = require("../models/user");
const logger = require("../utils/logger");

// Extract token from "Authorization: Bearer <token>"
const extractToken = (authHeader) => {
  if (!authHeader) return null;
  const parts = authHeader.split(" ");
  if (parts.length === 2 && parts[0] === "Bearer") {
    return parts[1];
  }
  return authHeader; // fallback if client sends token directly
};

const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers["authorization"];
    const token = extractToken(authHeader);

    if (!token) {
      return res.status(401).json({ error: "Access token required" });
    }

    const decoded = verifyToken(token);
    if (!decoded?.userId) {
      return res.status(401).json({ error: "Invalid token payload" });
    }

    const user = await getUserById(decoded.userId);
    if (!user) {
      return res.status(401).json({ error: "User not found" });
    }

    req.user = user;
    next();
  } catch (error) {
    logger.error("Authentication error:", error.message);
    return res.status(401).json({ error: "Invalid or expired token" });
  }
};

const optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers["authorization"];
    const token = extractToken(authHeader);

    if (!token) return next();

    const decoded = verifyToken(token);
    if (decoded?.userId) {
      const user = await getUserById(decoded.userId);
      if (user) req.user = user;
    }
    next();
  } catch (error) {
    logger.warn("Optional auth failed:", error.message);
    next(); // allow request to proceed
  }
};

module.exports = { authenticateToken, optionalAuth };
