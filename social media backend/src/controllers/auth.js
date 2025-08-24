// src/controllers/auth.js
const {
  createUser,
  getUserByUsername,
  verifyPassword,
} = require("../models/user");
const { generateToken } = require("../utils/jwt");
const logger = require("../utils/logger");

/**
 * Register a new user
 */
const register = async (req, res) => {
  try {
    const { username, email, password, full_name } = req.validatedData || req.body;

    if (!username || !email || !password || !full_name) {
      return res.status(400).json({ error: "username, email, password and full_name required" });
    }

    const user = await createUser({ username, email, password, full_name });

    // generate token payload consistent with middleware
    const token = generateToken({
      userId: user.id,
      username: user.username,
      email: user.email,
    });

    logger.verbose(`New user registered: ${username}`);

    return res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        full_name: user.full_name,
      },
      token,
    });
  } catch (error) {
    logger.critical("Registration error:", error);
    // if duplicate username/email, you may return 409 — models should throw a recognizable error
    return res.status(500).json({ error: "Internal server error" });
  }
};

/**
 * Login user
 */
const login = async (req, res) => {
  try {
    const { username, password } = req.validatedData || req.body;
    if (!username || !password) return res.status(400).json({ error: "username and password required" });

    const user = await getUserByUsername(username);
    if (!user) return res.status(401).json({ error: "Invalid credentials" });

    const isValidPassword = await verifyPassword(password, user.password_hash);
    if (!isValidPassword) return res.status(401).json({ error: "Invalid credentials" });

    const token = generateToken({
      userId: user.id,
      username: user.username,
      email: user.email,
    });

    logger.verbose(`User logged in: ${username}`);

    return res.json({
      message: "Login successful",
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        full_name: user.full_name,
      },
      token,
    });
  } catch (error) {
    logger.critical("Login error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

/**
 * Get current user profile
 */
const getProfile = async (req, res) => {
  try {
    const user = req.user;
    if (!user) return res.status(401).json({ error: "Unauthorized" });

    return res.json({
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        full_name: user.full_name,
        created_at: user.created_at,
      },
    });
  } catch (error) {
    logger.critical("Get profile error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = {
  register,
  login,
  getProfile,
};
