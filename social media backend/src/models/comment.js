// const { query } = require("../utils/database");

// /**
//  * Comment model for managing post comments
//  * TODO: Implement this model for the comment functionality
//  */

// // TODO: Implement createComment function
// // TODO: Implement updateComment function
// // TODO: Implement deleteComment function
// // TODO: Implement getPostComments function
// // TODO: Implement getCommentById function

// module.exports = {
// 	// Functions will be implemented here
// };













const { query } = require("../utils/database");

const createComment = async (userId, postId, comment) => {
  const r = await query(
    `INSERT INTO comments (post_id, user_id, text, created_at, is_deleted)
     VALUES ($1, $2, $3, NOW(), FALSE)
     RETURNING *`,
    [postId, userId, comment]
  );
  return r.rows[0];
};

const updateComment = async (commentId, userId, comment) => {
  const r = await query(
    `UPDATE comments 
     SET text = $3 
     WHERE id = $1 AND user_id = $2 AND is_deleted = FALSE
     RETURNING *`,
    [commentId, userId, comment]
  );
  return r.rows[0] || null;
};

const deleteComment = async (commentId, userId) => {
  const r = await query(
    `UPDATE comments SET is_deleted = TRUE
     WHERE id = $1 AND user_id = $2 AND is_deleted = FALSE`,
    [commentId, userId]
  );
  return r.rowCount > 0;
};

const getPostComments = async (postId, limit = 20, offset = 0) => {
  const r = await query(
    `SELECT c.*, u.username, u.full_name
     FROM comments c 
     JOIN users u ON u.id = c.user_id
     WHERE c.post_id = $1 AND c.is_deleted = FALSE
     ORDER BY c.created_at DESC
     LIMIT $2 OFFSET $3`,
    [postId, limit, offset]
  );
  return r.rows;
};

module.exports = { createComment, updateComment, deleteComment, getPostComments };
