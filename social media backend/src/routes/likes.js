// const express = require("express");
// const { authenticateToken } = require("../middleware/auth");

// const router = express.Router();

// /**
//  * Likes routes
//  * TODO: Implement like routes when like functionality is added
//  */

// // TODO: POST /api/likes - Like a post
// // TODO: DELETE /api/likes/:post_id - Unlike a post
// // TODO: GET /api/likes/post/:post_id - Get likes for a post
// // TODO: GET /api/likes/user/:user_id - Get posts liked by a user

// module.exports = router;















const express = require("express");
const { authenticateToken, optionalAuth } = require("../middleware/auth");
const { toggle, listForPost } = require("../controllers/likes");

const router = express.Router();

// toggle like/unlike
router.post("/:post_id/toggle", authenticateToken, toggle);

// list likes for a post
router.get("/post/:post_id", optionalAuth, listForPost);

module.exports = router;
