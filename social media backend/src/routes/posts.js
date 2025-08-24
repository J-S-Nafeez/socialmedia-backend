// const express = require("express");
// const { validateRequest, createPostSchema } = require("../utils/validation");
// const {
// 	create,
// 	getById,
// 	getUserPosts,
// 	getMyPosts,
// 	remove,
// } = require("../controllers/posts");
// const { authenticateToken, optionalAuth } = require("../middleware/auth");

// const router = express.Router();

// /**
//  * Posts routes
//  */

// // POST /api/posts - Create a new post
// router.post("/", authenticateToken, validateRequest(createPostSchema), create);

// // GET /api/posts/my - Get current user's posts
// router.get("/my", authenticateToken, getMyPosts);

// // GET /api/posts/:post_id - Get a single post by ID
// router.get("/:post_id", optionalAuth, getById);

// // GET /api/posts/user/:user_id - Get posts by a specific user
// router.get("/user/:user_id", optionalAuth, getUserPosts);

// // DELETE /api/posts/:post_id - Delete a post
// router.delete("/:post_id", authenticateToken, remove);

// // TODO: Add route for content feed
// // GET /api/posts/feed - Get posts from followed users

// // TODO: Add route for updating posts
// // PUT /api/posts/:post_id - Update a post

// module.exports = router;










// const express = require("express");
// const { validateRequest, createPostSchema, updatePostSchema } = require("../utils/validation");
// const {
//   create,
//   getById,
//   getUserPosts,
//   getMyPosts,
//   remove,
//   getFeed,
//   patchUpdate,
// } = require("../controllers/posts");
// const { authenticateToken, optionalAuth } = require("../middleware/auth");

// const router = express.Router();

// // create post
// router.post("/", authenticateToken, validateRequest(createPostSchema), create);

// // my posts
// router.get("/my", authenticateToken, getMyPosts);

// // user posts (place before :post_id to avoid collision)
// router.get("/user/:user_id", optionalAuth, getUserPosts);

// // feed
// router.get("/feed", authenticateToken, getFeed);

// // get single post
// router.get("/:post_id", optionalAuth, getById);

// // update post
// router.patch("/:post_id", authenticateToken, validateRequest(updatePostSchema), patchUpdate);

// // delete post
// router.delete("/:post_id", authenticateToken, remove);

// module.exports = router;














const express = require("express");
const { validateRequest, createPostSchema, updatePostSchema } = require("../utils/validation");
const {
  create,
  getById,
  getUserPosts,
  getMyPosts,
  remove,
  getFeed,
  patchUpdate,
} = require("../controllers/posts");
const { authenticateToken, optionalAuth } = require("../middleware/auth");

const router = express.Router();

// create post
router.post("/", authenticateToken, validateRequest(createPostSchema), create);

// my posts
router.get("/my", authenticateToken, getMyPosts);

// user posts (place before :post_id to avoid collision)
router.get("/user/:user_id", optionalAuth, getUserPosts);

// feed
router.get("/feed", authenticateToken, getFeed);

// get single post
router.get("/:post_id", optionalAuth, getById);

// update post
router.patch("/:post_id", authenticateToken, validateRequest(updatePostSchema), patchUpdate);

// delete post
router.delete("/:post_id", authenticateToken, remove);

module.exports = router;
