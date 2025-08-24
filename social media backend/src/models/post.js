// const { query } = require("../utils/database");

// /**
//  * Post model for database operations
//  */

// /**
//  * Create a new post
//  * @param {Object} postData - Post data
//  * @returns {Promise<Object>} Created post
//  */
// const createPost = async ({
//   user_id,
//   content,
//   media_url,
//   comments_enabled = true,
// }) => {
//   const result = await query(
//     `INSERT INTO posts (user_id, content, media_url, comments_enabled, created_at, is_deleted)
//      VALUES ($1, $2, $3, $4, NOW(), true)
//      RETURNING id, user_id, content, media_url, comments_enabled, created_at`,
//     [user_id, content, media_url, comments_enabled],
//   );

//   return result.rows[0];
// };

// /**
//  * Get post by ID
//  * @param {number} postId - Post ID
//  * @returns {Promise<Object|null>} Post object or null
//  */
// const getPostById = async (postId) => {
//   const result = await query(
//     `SELECT p.*, u.username, u.full_name
//      FROM posts p
//      JOIN users u ON p.user_id = u.id
//      WHERE p.id = $1`,
//     [postId],
//   );

//   return result.rows[0] || null;
// };

// /**
//  * Get posts by user ID
//  * @param {number} userId - User ID
//  * @param {number} limit - Number of posts to fetch
//  * @param {number} offset - Offset for pagination
//  * @returns {Promise<Array>} Array of posts
//  */
// const getPostsByUserId = async (userId, limit = 20, offset = 0) => {
//   const result = await query(
//     `SELECT p.*, u.username, u.full_name
//      FROM posts p
//      JOIN users u ON p.user_id = u.id
//      WHERE p.user_id = $1
//      ORDER BY p.created_at DESC
//      LIMIT $2 OFFSET $3`,
//     [userId, limit, offset],
//   );

//   return result.rows;
// };

// /**
//  * Delete a post
//  * @param {number} postId - Post ID
//  * @param {number} userId - User ID (for ownership verification)
//  * @returns {Promise<boolean>} Success status
//  */
// const deletePost = async (postId, userId) => {
//   const result = await query(
//     "UPDATE posts SET is_deleted = false WHERE id = $1 AND user_id = $2",
//     [postId, userId],
//   );

//   return result.rowCount > 0;
// };

// // TODO: Implement getFeedPosts function that returns posts from followed users
// // This should include pagination and ordering by creation date

// // TODO: Implement updatePost function for editing posts

// // TODO: Implement searchPosts function for content search

// module.exports = {
//   createPost,
//   getPostById,
//   getPostsByUserId,
//   deletePost,
// };











// const { query } = require("../utils/database");

// const createPost = async ({ user_id, content, media_url, comments_enabled = true }) => {
//   const result = await query(
//     `INSERT INTO posts (user_id, content, media_url, comments_enabled, created_at, is_deleted)
//      VALUES ($1, $2, $3, $4, NOW(), FALSE)
//      RETURNING id, user_id, content, media_url, comments_enabled, created_at`,
//     [user_id, content, media_url, comments_enabled]
//   );
//   return result.rows[0];
// };

// const getPostById = async (postId) => {
//   const result = await query(
//     `SELECT p.*, u.username, u.full_name,
//         (SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id) AS like_count,
//         (SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id AND c.is_deleted = FALSE) AS comment_count
//      FROM posts p
//      JOIN users u ON p.user_id = u.id
//      WHERE p.id = $1 AND p.is_deleted = FALSE`,
//     [postId]
//   );
//   return result.rows[0] || null;
// };

// const getPostsByUserId = async (userId, limit = 20, offset = 0) => {
//   const result = await query(
//     `SELECT p.*, u.username, u.full_name
//      FROM posts p
//      JOIN users u ON p.user_id = u.id
//      WHERE p.user_id = $1 AND p.is_deleted = FALSE
//      ORDER BY p.created_at DESC
//      LIMIT $2 OFFSET $3`,
//     [userId, limit, offset]
//   );
//   return result.rows;
// };

// const deletePost = async (postId, userId) => {
//   const result = await query(
//     "UPDATE posts SET is_deleted = TRUE WHERE id = $1 AND user_id = $2 AND is_deleted = FALSE",
//     [postId, userId]
//   );
//   return result.rowCount > 0;
// };

// const getFeedPosts = async (userId, limit = 20, offset = 0) => {
//   const result = await query(
//     `SELECT * FROM (
//        SELECT p.*, u.username, u.full_name, p.created_at
//        FROM posts p
//        JOIN follows f ON f.followee_id = p.user_id
//        JOIN users u ON u.id = p.user_id
//        WHERE f.follower_id = $1 AND p.is_deleted = FALSE
       
//        UNION ALL
       
//        SELECT p.*, u.username, u.full_name, p.created_at
//        FROM posts p
//        JOIN users u ON u.id = p.user_id
//        WHERE p.user_id = $1 AND p.is_deleted = FALSE
//      ) AS feed
//      ORDER BY created_at DESC
//      LIMIT $2 OFFSET $3`,
//     [userId, limit, offset]
//   );
//   return result.rows;
// };

// const updatePost = async (postId, userId, { content, media_url, comments_enabled }) => {
//   const result = await query(
//     `UPDATE posts SET
//        content = COALESCE($3, content),
//        media_url = COALESCE($4, media_url),
//        comments_enabled = CASE 
//          WHEN $5 IS NOT NULL THEN $5 
//          ELSE comments_enabled 
//        END
//      WHERE id = $1 AND user_id = $2 AND is_deleted = FALSE
//      RETURNING *`,
//     [postId, userId, content ?? null, media_url ?? null, comments_enabled ?? null]
//   );
//   return result.rows[0] || null;
// };

// module.exports = {
//   createPost,
//   getPostById,
//   getPostsByUserId,
//   deletePost,
//   getFeedPosts,
//   updatePost,
// };























const { query } = require("../utils/database");

// Create a new post
const createPost = async ({ user_id, content, media_url = null, comments_enabled = true }) => {
  const r = await query(
    `INSERT INTO posts (user_id, content, media_url, comments_enabled, created_at, is_deleted)
     VALUES ($1, $2, $3, $4, NOW(), FALSE)
     RETURNING *`,
    [user_id, content, media_url, comments_enabled]
  );
  return r.rows[0];
};

// Get post by ID
const getPostById = async (postId) => {
  const r = await query(
    `SELECT p.*, u.username, u.full_name,
        (SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id) AS like_count,
        (SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id AND c.is_deleted = FALSE) AS comment_count
     FROM posts p
     JOIN users u ON u.id = p.user_id
     WHERE p.id = $1 AND p.is_deleted = FALSE`,
    [postId]
  );
  return r.rows[0] || null;
};

// Get posts by user
const getPostsByUserId = async (userId, limit = 20, offset = 0) => {
  const r = await query(
    `SELECT * FROM posts
     WHERE user_id = $1 AND is_deleted = FALSE
     ORDER BY created_at DESC
     LIMIT $2 OFFSET $3`,
    [userId, limit, offset]
  );
  return r.rows;
};

// Delete post
const deletePost = async (postId, userId) => {
  const r = await query(
    `UPDATE posts SET is_deleted = TRUE
     WHERE id = $1 AND user_id = $2 AND is_deleted = FALSE`,
    [postId, userId]
  );
  return r.rowCount > 0;
};

// Get feed posts for user (from followed users)
const getFeedPosts = async (userId, limit = 20, offset = 0) => {
  const r = await query(
    `SELECT p.*, u.username, u.full_name
     FROM posts p
     JOIN users u ON u.id = p.user_id
     WHERE p.user_id IN (SELECT followee_id FROM followers WHERE follower_id = $1)
       AND p.is_deleted = FALSE
     ORDER BY p.created_at DESC
     LIMIT $2 OFFSET $3`,
    [userId, limit, offset]
  );
  return r.rows;
};

// Update post (PATCH)
// const updatePost = async (postId, userId, data) => {
//   const content = data.content ?? null;
//   const media_url = data.media_url ?? null;
//   const comments_enabled = data.comments_enabled ?? null;

//   const fields = [];
//   const values = [];
//   let idx = 1;

//   if (content !== null) {
//     fields.push(`content = $${idx++}`);
//     values.push(content);
//   }
//   if (media_url !== null) {
//     fields.push(`media_url = $${idx++}`);
//     values.push(media_url);
//   }
//   if (comments_enabled !== null) {
//     fields.push(`comments_enabled = $${idx++}`);
//     values.push(comments_enabled);
//   }

//   if (fields.length === 0) return null;

//   values.push(postId);
//   values.push(userId);

//   const r = await query(
//     `UPDATE posts SET ${fields.join(", ")} 
//      WHERE id = $${idx++} AND user_id = $${idx} 
//      RETURNING *`,
//     values
//   );

//   return r.rows[0] || null;
// };


const updatePost = async (postId, userId, data) => {
  const { content, comments_enabled, media_url } = data;

  // Build dynamic SET clause and values array
  const setClauses = [];
  const values = [];
  let idx = 1;

  if (content !== undefined) {
    setClauses.push(`content = $${idx++}`);
    values.push(content);
  }
  if (comments_enabled !== undefined) {
    setClauses.push(`comments_enabled = $${idx++}`);
    values.push(comments_enabled);
  }
  if (media_url !== undefined) {
    setClauses.push(`media_url = $${idx++}`);
    values.push(media_url);
  }

  if (setClauses.length === 0) return null; // nothing to update

  values.push(postId); // $idx = postId
  values.push(userId); // $idx+1 = userId

  const sql = `
    UPDATE posts
    SET ${setClauses.join(", ")}
    WHERE id = $${idx++} AND user_id = $${idx++} AND is_deleted = FALSE
    RETURNING *
  `;

  const r = await query(sql, values);
  return r.rows[0] || null;
};


module.exports = {
  createPost,
  getPostById,
  getPostsByUserId,
  deletePost,
  getFeedPosts,
  updatePost,
};
