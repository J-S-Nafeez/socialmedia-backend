// const {
//   createPost,
//   getPostById,
//   getPostsByUserId,
//   deletePost,
// } = require("../models/post.js");
// const logger = require("../utils/logger");

// /**
//  * Create a new post
//  */
// const create = async (req, res) => {
//   try {
//     const { content, media_url, comments_enabled } = req.validatedData;
//     const userId = req.user.id;

//     const post = await createPost({
//       user_id: userId,
//       content,
//       media_url,
//       comments_enabled,
//     });

//     logger.verbose(`User ${userId} created post ${post.id}`);

//     res.status(201).json({
//       message: "Post created successfully",
//       post,
//     });
//   } catch (error) {
//     logger.critical("Create post error:", error);
//     res.status(500).json({ error: "Internal server error" });
//   }
// };

// /**
//  * Get a single post by ID
//  */
// const getById = async (req, res) => {
//   try {
//     const { post_id } = req.params;

//     const post = await getPostById(parseInt(post_id));

//     if (!post) {
//       return res.status(404).json({ error: "Post not found" });
//     }

//     res.json({ post });
//   } catch (error) {
//     logger.critical("Get post error:", error);
//     res.status(500).json({ error: "Internal server error" });
//   }
// };

// /**
//  * Get posts by a specific user
//  */
// const getUserPosts = async (req, res) => {
//   try {
//     const { user_id } = req.params;
//     const page = parseInt(req.query.page) || 1;
//     const limit = parseInt(req.query.limit) || 20;
//     const offset = (page - 1) * limit;

//     const posts = await getPostsByUserId(parseInt(user_id), limit, offset);

//     res.json({
//       posts,
//       pagination: {
//         page,
//         limit,
//         hasMore: posts.length === limit,
//       },
//     });
//   } catch (error) {
//     logger.critical("Get user posts error:", error);
//     res.status(500).json({ error: "Internal server error" });
//   }
// };

// /**
//  * Get current user's posts
//  */
// const getMyPosts = async (req, res) => {
//   try {
//     const { user_id: userId } = req.params;
//     const page = parseInt(req.query.page) || 1;
//     const limit = parseInt(req.query.limit) || 20;
//     const offset = (page - 1) * limit;

//     const posts = await getPostsByUserId(userId, limit, offset);

//     res.json({
//       posts,
//       pagination: {
//         page,
//         limit,
//         hasMore: posts.length === limit,
//       },
//     });
//   } catch (error) {
//     logger.critical("Get my posts error:", error);
//     res.status(500).json({ error: "Internal server error" });
//   }
// };

// /**
//  * Delete a post
//  */
// const remove = async (req, res) => {
//   try {
//     const { post_id } = req.params;
//     const userId = req.user.id;

//     const success = await deletePost(parseInt(post_id), userId);

//     if (!success) {
//       return res.status(404).json({ error: "Post not found or unauthorized" });
//     }

//     logger.verbose(`User ${userId} deleted post ${post_id}`);

//     res.json({ message: "Post deleted successfully" });
//   } catch (error) {
//     logger.critical("Delete post error:", error);
//     res.status(500).json({ error: "Internal server error" });
//   }
// };

// // TODO: Implement getFeed controller for content feed functionality
// // This should return posts from users that the current user follows

// // TODO: Implement updatePost controller for editing posts

// // TODO: Implement searchPosts controller for searching posts by content

// module.exports = {
//   create,
//   getById,
//   getUserPosts,
//   getMyPosts,
//   remove,
// };















// // src/controllers/posts.js
// const { createPost, getPostById, getPostsByUserId, deletePost, getFeedPosts, updatePost } =
//   require("../models/post");
// const logger = require("../utils/logger");

// const create = async (req, res) => {
//   try {
//     const { content, media_url, comments_enabled } = req.validatedData || req.body;
//     const userId = req.user && req.user.id;
//     if (!userId) return res.status(401).json({ error: "Unauthorized" });

//     if (!content || String(content).trim().length === 0) return res.status(400).json({ error: "Content required" });

//     const post = await createPost({ user_id: userId, content: content.trim(), media_url, comments_enabled });
//     logger.verbose(`User ${userId} created post ${post.id}`);
//     return res.status(201).json({ message: "Post created successfully", post });
//   } catch (error) {
//     logger.critical("Create post error:", error);
//     return res.status(500).json({ error: "Internal server error" });
//   }
// };

// const getById = async (req, res) => {
//   try {
//     const postId = parseInt(req.params.post_id, 10);
//     if (!Number.isInteger(postId)) return res.status(400).json({ error: "Invalid post id" });

//     const post = await getPostById(postId);
//     if (!post) return res.status(404).json({ error: "Post not found" });
//     return res.json({ post });
//   } catch (error) {
//     logger.critical("Get post error:", error);
//     return res.status(500).json({ error: "Internal server error" });
//   }
// };

// const getUserPosts = async (req, res) => {
//   try {
//     const userId = parseInt(req.params.user_id, 10);
//     if (!Number.isInteger(userId)) return res.status(400).json({ error: "Invalid user id" });

//     const page = Math.max(1, parseInt(req.query.page, 10) || 1);
//     const limit = Math.max(1, Math.min(100, parseInt(req.query.limit, 10) || 20));
//     const offset = (page - 1) * limit;
//     const posts = await getPostsByUserId(userId, limit, offset);
//     return res.json({ posts, pagination: { page, limit, hasMore: posts.length === limit } });
//   } catch (error) {
//     logger.critical("Get user posts error:", error);
//     return res.status(500).json({ error: "Internal server error" });
//   }
// };

// const getMyPosts = async (req, res) => {
//   try {
//     const userId = req.user && req.user.id;
//     if (!userId) return res.status(401).json({ error: "Unauthorized" });

//     const page = Math.max(1, parseInt(req.query.page, 10) || 1);
//     const limit = Math.max(1, Math.min(100, parseInt(req.query.limit, 10) || 20));
//     const offset = (page - 1) * limit;
//     const posts = await getPostsByUserId(userId, limit, offset);
//     return res.json({ posts, pagination: { page, limit, hasMore: posts.length === limit } });
//   } catch (error) {
//     logger.critical("Get my posts error:", error);
//     return res.status(500).json({ error: "Internal server error" });
//   }
// };

// const remove = async (req, res) => {
//   try {
//     const postId = parseInt(req.params.post_id, 10);
//     if (!Number.isInteger(postId)) return res.status(400).json({ error: "Invalid post id" });

//     const userId = req.user && req.user.id;
//     if (!userId) return res.status(401).json({ error: "Unauthorized" });

//     const success = await deletePost(postId, userId);
//     if (!success) return res.status(404).json({ error: "Post not found or unauthorized" });
//     logger.verbose(`User ${userId} deleted post ${postId}`);
//     return res.json({ message: "Post deleted successfully" });
//   } catch (error) {
//     logger.critical("Delete post error:", error);
//     return res.status(500).json({ error: "Internal server error" });
//   }
// };

// const getFeed = async (req, res) => {
//   try {
//     const userId = req.user && req.user.id;
//     if (!userId) return res.status(401).json({ error: "Unauthorized" });

//     const page = Math.max(1, parseInt(req.query.page, 10) || 1);
//     const limit = Math.max(1, Math.min(100, parseInt(req.query.limit, 10) || 20));
//     const offset = (page - 1) * limit;
//     const posts = await getFeedPosts(userId, limit, offset);
//     return res.json({ posts, pagination: { page, limit, hasMore: posts.length === limit } });
//   } catch (error) {
//     logger.critical("Get feed error:", error);
//     return res.status(500).json({ error: "Internal server error" });
//   }
// };

// const patchUpdate = async (req, res) => {
//   try {
//     const userId = req.user && req.user.id;
//     if (!userId) return res.status(401).json({ error: "Unauthorized" });

//     const postId = parseInt(req.params.post_id, 10);
//     if (!Number.isInteger(postId)) return res.status(400).json({ error: "Invalid post id" });

//     const updated = await updatePost(postId, userId, req.validatedData || req.body || {});
//     if (!updated) return res.status(404).json({ error: "Post not found or unauthorized" });
//     return res.json({ message: "Post updated", post: updated });
//   } catch (error) {
//     logger.critical("Update post error:", error);
//     return res.status(500).json({ error: "Internal server error" });
//   }
// };

// module.exports = { create, getById, getUserPosts, getMyPosts, remove, getFeed, patchUpdate };























const {
  createPost,
  getPostById,
  getPostsByUserId,
  deletePost,
  getFeedPosts,
  updatePost,
} = require("../models/post");
const logger = require("../utils/logger");

// Create post
const create = async (req, res) => {
  try {
    const { content, media_url, comments_enabled } = req.validatedData || req.body;
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ error: "Unauthorized" });
    if (!content || String(content).trim().length === 0) return res.status(400).json({ error: "Content required" });

    const post = await createPost({ user_id: userId, content: content.trim(), media_url, comments_enabled });
    logger.verbose(`User ${userId} created post ${post.id}`);
    return res.status(201).json({ message: "Post created successfully", post });
  } catch (error) {
    logger.critical("Create post error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

// Get post by ID
const getById = async (req, res) => {
  try {
    const postId = parseInt(req.params.post_id, 10);
    if (!Number.isInteger(postId)) return res.status(400).json({ error: "Invalid post id" });

    const post = await getPostById(postId);
    if (!post) return res.status(404).json({ error: "Post not found" });
    return res.json({ post });
  } catch (error) {
    logger.critical("Get post error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

// Get posts by user
const getUserPosts = async (req, res) => {
  try {
    const userId = parseInt(req.params.user_id, 10);
    if (!Number.isInteger(userId)) return res.status(400).json({ error: "Invalid user id" });

    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.max(1, Math.min(100, parseInt(req.query.limit, 10) || 20));
    const offset = (page - 1) * limit;
    const posts = await getPostsByUserId(userId, limit, offset);
    return res.json({ posts, pagination: { page, limit, hasMore: posts.length === limit } });
  } catch (error) {
    logger.critical("Get user posts error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

// Get my posts
const getMyPosts = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ error: "Unauthorized" });

    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.max(1, Math.min(100, parseInt(req.query.limit, 10) || 20));
    const offset = (page - 1) * limit;
    const posts = await getPostsByUserId(userId, limit, offset);
    return res.json({ posts, pagination: { page, limit, hasMore: posts.length === limit } });
  } catch (error) {
    logger.critical("Get my posts error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

// Delete post
const remove = async (req, res) => {
  try {
    const postId = parseInt(req.params.post_id, 10);
    if (!Number.isInteger(postId)) return res.status(400).json({ error: "Invalid post id" });

    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ error: "Unauthorized" });

    const success = await deletePost(postId, userId);
    if (!success) return res.status(404).json({ error: "Post not found or unauthorized" });

    logger.verbose(`User ${userId} deleted post ${postId}`);
    return res.json({ message: "Post deleted successfully" });
  } catch (error) {
    logger.critical("Delete post error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

// Get feed
const getFeed = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ error: "Unauthorized" });

    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.max(1, Math.min(100, parseInt(req.query.limit, 10) || 20));
    const offset = (page - 1) * limit;
    const posts = await getFeedPosts(userId, limit, offset);
    return res.json({ posts, pagination: { page, limit, hasMore: posts.length === limit } });
  } catch (error) {
    logger.critical("Get feed error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

// PATCH update post
const patchUpdate = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ error: "Unauthorized" });

    const postId = parseInt(req.params.post_id, 10);
    if (!Number.isInteger(postId)) return res.status(400).json({ error: "Invalid post id" });

    const updated = await updatePost(postId, userId, req.validatedData || req.body);
    if (!updated) return res.status(404).json({ error: "Post not found or nothing to update" });

    return res.json({ message: "Post updated", post: updated });
  } catch (error) {
    logger.critical("Update post error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = { create, getById, getUserPosts, getMyPosts, remove, getFeed, patchUpdate };
