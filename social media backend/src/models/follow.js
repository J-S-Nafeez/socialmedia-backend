// const { query } = require("../utils/database");

// /**
//  * Follow model for managing user relationships
//  * TODO: Implement this model for the follow functionality
//  */

// // TODO: Implement followUser function
// // TODO: Implement unfollowUser function
// // TODO: Implement getFollowing function
// // TODO: Implement getFollowers function
// // TODO: Implement getFollowCounts function

// module.exports = {
// 	// Functions will be implemented here
// };














const { query } = require("../utils/database");

const followUser = async (followerId, followeeId) => {
  if (followerId === followeeId) return false;
  const r = await query(
    `INSERT INTO follows (follower_id, followee_id, created_at)
     VALUES ($1, $2, NOW()) ON CONFLICT DO NOTHING`,
    [followerId, followeeId]
  );
  return r.rowCount > 0;
};

const unfollowUser = async (followerId, followeeId) => {
  const r = await query(
    `DELETE FROM follows WHERE follower_id = $1 AND followee_id = $2`,
    [followerId, followeeId]
  );
  return r.rowCount > 0;
};

const getFollowing = async (userId, limit = 50, offset = 0) => {
  const r = await query(
    `SELECT u.id, u.username, u.full_name
     FROM follows f 
     JOIN users u ON u.id = f.followee_id
     WHERE f.follower_id = $1
     ORDER BY f.created_at DESC
     LIMIT $2 OFFSET $3`,
    [userId, limit, offset]
  );
  return r.rows;
};

const getFollowers = async (userId, limit = 50, offset = 0) => {
  const r = await query(
    `SELECT u.id, u.username, u.full_name
     FROM follows f 
     JOIN users u ON u.id = f.follower_id
     WHERE f.followee_id = $1
     ORDER BY f.created_at DESC
     LIMIT $2 OFFSET $3`,
    [userId, limit, offset]
  );
  return r.rows;
};

const getFollowCounts = async (userId) => {
  const r = await query(
    `SELECT
       (SELECT COUNT(*)::int FROM follows WHERE follower_id = $1) AS following,
       (SELECT COUNT(*)::int FROM follows WHERE followee_id = $1) AS followers`,
    [userId]
  );
  return r.rows[0];
};

module.exports = { followUser, unfollowUser, getFollowing, getFollowers, getFollowCounts };
