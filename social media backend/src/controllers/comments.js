// // TODO: Implement comments controller
// // This controller should handle:
// // - Creating comments on posts
// // - Editing user's own comments
// // - Deleting user's own comments
// // - Getting comments for a post
// // - Pagination for comments

// const logger = require("../utils/logger");

// // TODO: Implement createComment function
// // TODO: Implement updateComment function
// // TODO: Implement deleteComment function
// // TODO: Implement getPostComments function

// module.exports = {
// 	// Functions will be implemented here
// };















const { getPostById } = require("../models/post");
const { createComment, updateComment, deleteComment, getPostComments } = require("../models/comment");
const logger = require("../utils/logger");

const ensureCommentsOpen = async (postId) => {
  const post = await getPostById(postId);
  if (!post) return { ok: false, code: 404, msg: "Post not found" };
  if (!post.comments_enabled) return { ok: false, code: 400, msg: "Comments disabled by author" };
  return { ok: true };
};

const create = async (req, res) => {
  try {
    const userId = req.user.id;
    const { post_id, text } = req.body;
    const check = await ensureCommentsOpen(parseInt(post_id, 10));
    if (!check.ok) return res.status(check.code).json({ error: check.msg });
    const comment = await createComment(userId, parseInt(post_id, 10), text);
    res.status(201).json({ comment });
  } catch (e) {
    logger.critical("Create comment error:", e);
    res.status(500).json({ error: "Internal server error" });
  }
};

const update = async (req, res) => {
  try {
    const commentId = parseInt(req.params.comment_id, 10);
    const { text } = req.body;
    const updated = await updateComment(commentId, req.user.id, text);
    if (!updated) return res.status(404).json({ error: "Comment not found or unauthorized" });
    res.json({ comment: updated });
  } catch (e) {
    logger.critical("Update comment error:", e);
    res.status(500).json({ error: "Internal server error" });
  }
};

const remove = async (req, res) => {
  try {
    const ok = await deleteComment(parseInt(req.params.comment_id, 10), req.user.id);
    if (!ok) return res.status(404).json({ error: "Comment not found or unauthorized" });
    res.json({ message: "Comment deleted" });
  } catch (e) {
    logger.critical("Delete comment error:", e);
    res.status(500).json({ error: "Internal server error" });
  }
};

const listForPost = async (req, res) => {
  const postId = parseInt(req.params.post_id, 10);
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 20;
  const offset = (page - 1) * limit;
  const rows = await getPostComments(postId, limit, offset);
  res.json({ comments: rows, pagination: { page, limit, hasMore: rows.length === limit } });
};

module.exports = { create, update, remove, listForPost };
