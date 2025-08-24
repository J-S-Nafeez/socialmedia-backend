// // TODO: Implement likes controller
// // This controller should handle:
// // - Liking posts
// // - Unliking posts
// // - Getting likes for a post
// // - Getting posts liked by a user

// const logger = require("../utils/logger");

// // TODO: Implement likePost function
// // TODO: Implement unlikePost function
// // TODO: Implement getPostLikes function
// // TODO: Implement getUserLikes function

// module.exports = {
// 	// Functions will be implemented here
// };














// src/controllers/likes.js
const { likePost, unlikePost, getPostLikes, hasUserLikedPost } = require("../models/like");
const logger = require("../utils/logger");

const toggle = async (req, res) => {
  try {
    const userId = req.user && req.user.id;
    if (!userId) return res.status(401).json({ error: "Unauthorized" });

    const postId = parseInt(req.params.post_id, 10);
    if (!Number.isInteger(postId)) return res.status(400).json({ error: "Invalid post id" });

    const already = await hasUserLikedPost(userId, postId);
    if (already) {
      await unlikePost(userId, postId);
      return res.json({ liked: false });
    }
    await likePost(userId, postId);
    return res.json({ liked: true });
  } catch (e) {
    logger.critical("Like toggle error:", e);
    return res.status(500).json({ error: "Internal server error" });
  }
};

const listForPost = async (req, res) => {
  try {
    const postId = parseInt(req.params.post_id, 10);
    if (!Number.isInteger(postId)) return res.status(400).json({ error: "Invalid post id" });

    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.max(1, Math.min(200, parseInt(req.query.limit, 10) || 50));
    const offset = (page - 1) * limit;
    const rows = await getPostLikes(postId, limit, offset);
    return res.json({ likes: rows, pagination: { page, limit, hasMore: rows.length === limit } });
  } catch (e) {
    logger.critical("List likes error:", e);
    return res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = { toggle, listForPost };
