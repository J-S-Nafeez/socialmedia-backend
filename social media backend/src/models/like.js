// const { query } = require("../utils/database");

// /**
//  * Like model for managing post likes
//  * TODO: Implement this model for the like functionality
//  */

// // TODO: Implement likePost function
// // TODO: Implement unlikePost function
// // TODO: Implement getPostLikes function
// // TODO: Implement getUserLikes function
// // TODO: Implement hasUserLikedPost function

// module.exports = {
// 	// Functions will be implemented here
// };














const { query } = require("../utils/database");

const likePost = async (userId, postId) => {
  const r = await query(
    `INSERT INTO likes (user_id, post_id, created_at)
     VALUES ($1, $2, NOW()) ON CONFLICT DO NOTHING`,
    [userId, postId]
  );
  return r.rowCount > 0;
};

const unlikePost = async (userId, postId) => {
  const r = await query(`DELETE FROM likes WHERE user_id = $1 AND post_id = $2`, [userId, postId]);
  return r.rowCount > 0;
};

const getPostLikes = async (postId, limit = 50, offset = 0) => {
  const r = await query(
    `SELECT u.id, u.username, u.full_name, l.created_at
     FROM likes l 
     JOIN users u ON u.id = l.user_id
     WHERE l.post_id = $1
     ORDER BY l.created_at DESC
     LIMIT $2 OFFSET $3`,
    [postId, limit, offset]
  );
  return r.rows;
};

const hasUserLikedPost = async (userId, postId) => {
  const r = await query(`SELECT 1 FROM likes WHERE user_id = $1 AND post_id = $2`, [userId, postId]);
  return r.rowCount > 0;
};

module.exports = { likePost, unlikePost, getPostLikes, hasUserLikedPost };
