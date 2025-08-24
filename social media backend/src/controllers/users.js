// // TODO: Implement users controller
// // This controller should handle:
// // - Following a user
// // - Unfollowing a user
// // - Getting users that the current user is following
// // - Getting users that follow the current user
// // - Getting follow counts for a user

// const logger = require("../utils/logger");

// // TODO: Implement follow function
// // TODO: Implement unfollow function
// // TODO: Implement getMyFollowing function
// // TODO: Implement getMyFollowers function

// module.exports = {
// 	// Functions will be implemented here
// };






















// src/controllers/users.js
const { followUser, unfollowUser, getFollowers, getFollowing, getFollowCounts } =
  require("../models/follow");
const logger = require("../utils/logger");

const follow = async (req, res) => {
  try {
    const followerId = req.user && req.user.id;
    if (!followerId) return res.status(401).json({ error: "Unauthorized" });

    const { user_id } = req.validatedData || req.body;
    const followeeId = parseInt(user_id, 10);
    if (!Number.isInteger(followeeId)) return res.status(400).json({ error: "Invalid user_id" });
    if (followeeId === followerId) return res.status(400).json({ error: "Cannot follow yourself" });

    const ok = await followUser(followerId, followeeId);
    return res.json({ followed: ok });
  } catch (e) {
    logger.critical("Follow error:", e);
    return res.status(500).json({ error: "Internal server error" });
  }
};

const unfollow = async (req, res) => {
  try {
    const followerId = req.user && req.user.id;
    if (!followerId) return res.status(401).json({ error: "Unauthorized" });

    const { user_id } = req.validatedData || req.body;
    const followeeId = parseInt(user_id, 10);
    if (!Number.isInteger(followeeId)) return res.status(400).json({ error: "Invalid user_id" });

    const ok = await unfollowUser(followerId, followeeId);
    return res.json({ unfollowed: ok });
  } catch (e) {
    logger.critical("Unfollow error:", e);
    return res.status(500).json({ error: "Internal server error" });
  }
};

const myFollowing = async (req, res) => {
  try {
    const userId = req.user && req.user.id;
    if (!userId) return res.status(401).json({ error: "Unauthorized" });

    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.max(1, Math.min(200, parseInt(req.query.limit, 10) || 50));
    const offset = (page - 1) * limit;
    const rows = await getFollowing(userId, limit, offset);
    return res.json({ users: rows, pagination: { page, limit, hasMore: rows.length === limit } });
  } catch (e) {
    logger.critical("Get following error:", e);
    return res.status(500).json({ error: "Internal server error" });
  }
};

const myFollowers = async (req, res) => {
  try {
    const userId = req.user && req.user.id;
    if (!userId) return res.status(401).json({ error: "Unauthorized" });

    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.max(1, Math.min(200, parseInt(req.query.limit, 10) || 50));
    const offset = (page - 1) * limit;
    const rows = await getFollowers(userId, limit, offset);
    return res.json({ users: rows, pagination: { page, limit, hasMore: rows.length === limit } });
  } catch (e) {
    logger.critical("Get followers error:", e);
    return res.status(500).json({ error: "Internal server error" });
  }
};

const myFollowStats = async (req, res) => {
  try {
    const userId = req.user && req.user.id;
    if (!userId) return res.status(401).json({ error: "Unauthorized" });

    const stats = await getFollowCounts(userId);
    return res.json(stats);
  } catch (e) {
    logger.critical("Get follow stats error:", e);
    return res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = { follow, unfollow, myFollowing, myFollowers, myFollowStats };
