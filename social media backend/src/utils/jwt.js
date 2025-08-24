// src/utils/jwt.js
const jwt = require("jsonwebtoken");
const logger = require("./logger");

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  logger.critical("JWT_SECRET is not set in environment variables");
}

/**
 * Remove possible "Bearer " prefix from an Authorization header value.
 * Accepts either the header string ("Bearer <token>") or the raw token.
 * Returns null if input is falsy.
 */
const stripBearer = (authHeaderOrToken) => {
  if (!authHeaderOrToken) return null;
  const s = String(authHeaderOrToken).trim();
  if (!s) return null;
  const parts = s.split(/\s+/);
  if (parts.length === 1) return parts[0]; // token only
  // e.g. ["Bearer", "<token>"]
  return parts[parts.length - 1];
};

/**
 * Generate JWT token for user authentication
 * @param {Object} payload - User data to encode in token
 * @param {string} expiresIn - optional expiration (default "24h")
 * @returns {string} JWT token
 */
const generateToken = (payload, expiresIn = "24h") => {
  if (!JWT_SECRET) throw new Error("JWT_SECRET not configured");
  return jwt.sign(payload, JWT_SECRET, { expiresIn });
};

/**
 * Verify JWT token
 * @param {string} token - JWT token (raw token, not "Bearer ..." header)
 * @returns {Object} Decoded token payload
 */
const verifyToken = (token) => {
  if (!JWT_SECRET) throw new Error("JWT_SECRET not configured");
  if (!token) throw new Error("Token is required for verification");
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    logger.critical("Token verification failed:", error.message);
    throw error;
  }
};

module.exports = {
  generateToken,
  verifyToken,
  stripBearer,
};
