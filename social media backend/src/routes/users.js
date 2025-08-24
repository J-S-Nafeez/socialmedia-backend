// const express = require("express");
// const { authenticateToken } = require("../middleware/auth");

// const router = express.Router();

// /**
//  * User-related routes
//  * TODO: Implement user routes when follow functionality is added
//  */

// // TODO: POST /api/users/follow - Follow a user
// // TODO: DELETE /api/users/unfollow - Unfollow a user
// // TODO: GET /api/users/following - Get users that current user follows
// // TODO: GET /api/users/followers - Get users that follow current user
// // TODO: GET /api/users/stats - Get follow stats for current user
// // TODO: POST /api/users/search - Find users by name

// module.exports = router;






















// const express = require("express");
// const { authenticateToken } = require("../middleware/auth");
// const {
//   follow,
//   unfollow,
//   myFollowing,
//   myFollowers,
//   myFollowStats,
// } = require("../controllers/users");

// const router = express.Router();

// // follow / unfollow
// router.post("/follow", authenticateToken, follow);
// router.post("/unfollow", authenticateToken, unfollow);

// // my following list
// router.get("/following", authenticateToken, myFollowing);

// // my followers list
// router.get("/followers", authenticateToken, myFollowers);

// // stats
// router.get("/stats", authenticateToken, myFollowStats);

// module.exports = router;







// const express = require("express");
// const { authenticateToken } = require("../middleware/auth");
// const {
//   follow,
//   unfollow,
//   myFollowing,
//   myFollowers,
//   myFollowStats,
// } = require("../controllers/users");
// const { query } = require("../utils/database"); // for DB queries

// const router = express.Router();

// // follow / unfollow
// router.post("/follow", authenticateToken, follow);
// router.post("/unfollow", authenticateToken, unfollow);

// // my following list
// router.get("/following", authenticateToken, myFollowing);

// // my followers list
// router.get("/followers", authenticateToken, myFollowers);

// // stats
// router.get("/stats", authenticateToken, myFollowStats);

// // ===== New: search users =====
// router.get("/search", authenticateToken, async (req, res) => {
//   const { name } = req.query;
//   if (!name) return res.status(400).json({ error: "Query parameter 'name' is required" });

//   try {
//     const r = await query(
//       `SELECT id, username, full_name, email
//        FROM users
//        WHERE (username ILIKE $1 OR full_name ILIKE $1) AND is_deleted = FALSE
//        LIMIT 20`,
//       [`%${name}%`]
//     );
//     res.json(r.rows);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Internal server error" });
//   }
// });

// module.exports = router;




















const express = require("express");
const { authenticateToken } = require("../middleware/auth");
const {
  registerUser,
  loginUser,
  follow,
  unfollow,
  myFollowing,
  myFollowers,
  myFollowStats,
} = require("../controllers/users");

const router = express.Router();

// ===== Auth routes =====
// router.post("/register", registerUser);
// router.post("/login", loginUser);

// ===== Follow/unfollow routes =====
router.post("/follow", authenticateToken, follow);
router.post("/unfollow", authenticateToken, unfollow);

// My following list
router.get("/following", authenticateToken, myFollowing);

// My followers list
router.get("/followers", authenticateToken, myFollowers);

// Stats
router.get("/stats", authenticateToken, myFollowStats);

// Search users
router.get("/search", authenticateToken, async (req, res) => {
  const { name } = req.query;
  if (!name) return res.status(400).json({ error: "Query parameter 'name' is required" });

  try {
    const r = await query(
      `SELECT id, username, full_name, email
       FROM users
       WHERE (username ILIKE $1 OR full_name ILIKE $1) AND is_deleted = FALSE
       LIMIT 20`,
      [`%${name}%`]
    );
    res.json(r.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
