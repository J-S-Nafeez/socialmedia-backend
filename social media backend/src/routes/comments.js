// const express = require("express");
// const { authenticateToken } = require("../middleware/auth");

// const router = express.Router();

// /**
//  * Comments routes
//  * TODO: Implement comment routes when comment functionality is added
//  */

// // TODO: POST /api/comments - Create a comment on a post
// // TODO: PUT /api/comments/:comment_id - Update a comment
// // TODO: DELETE /api/comments/:comment_id - Delete a comment
// // TODO: GET /api/comments/post/:post_id - Get comments for a post

// module.exports = router;

















const express = require("express");
const { authenticateToken, optionalAuth } = require("../middleware/auth");
const { create, update, remove, listForPost } = require("../controllers/comments");
const { validateRequest, createCommentSchema } = require("../utils/validation");

const router = express.Router();

// create comment
router.post("/", authenticateToken, validateRequest(createCommentSchema), create);

// update comment
router.put("/:comment_id", authenticateToken, update);

// delete comment
router.delete("/:comment_id", authenticateToken, remove);

// get comments for a post
router.get("/post/:post_id", optionalAuth, listForPost);

module.exports = router;
