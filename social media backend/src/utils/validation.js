// const Joi = require("joi");

// /**
//  * Validation schemas for API endpoints
//  */

// const userRegistrationSchema = Joi.object({
// 	username: Joi.string().alphanum().min(3).max(30).required(),
// 	email: Joi.string().email().required(),
// 	password: Joi.string().min(6).required(),
// 	full_name: Joi.string().min(1).max(100).required(),
// });

// const userLoginSchema = Joi.object({
// 	username: Joi.string().required(),
// 	password: Joi.string().required(),
// });

// const createPostSchema = Joi.object({
// 	content: Joi.string().min(1).max(1000).required(),
// 	media_url: Joi.string().uri().optional(),
// 	comments_enabled: Joi.boolean().default(true),
// });

// /**
//  * Middleware to validate request body against schema
//  * @param {Joi.Schema} schema - Joi validation schema
//  * @returns {Function} Express middleware function
//  */
// const validateRequest = (schema) => {
// 	return (req, res, next) => {
// 		const { error, value } = schema.validate(req.body);

// 		if (error) {
// 			return res.status(400).json({
// 				error: "Validation failed",
// 				details: error.details.map((detail) => detail.message),
// 			});
// 		}

// 		req.validatedData = value;
// 		next();
// 	};
// };

// module.exports = {
// 	userRegistrationSchema,
// 	userLoginSchema,
// 	createPostSchema,
// 	validateRequest,
// };



















// src/utils/validation.js
const Joi = require("joi");

/**
 * Validation schemas for API endpoints
 */
const userRegistrationSchema = Joi.object({
  username: Joi.string().alphanum().min(3).max(30).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  full_name: Joi.string().min(1).max(100).required(),
});

const userLoginSchema = Joi.object({
  username: Joi.string().required(),
  password: Joi.string().required(),
});

const createPostSchema = Joi.object({
  content: Joi.string().min(1).max(1000).required(),
  media_url: Joi.string().uri().optional().allow(null, ""),
  comments_enabled: Joi.boolean().default(true),
});

const updatePostSchema = Joi.object({
  content: Joi.string().min(1).max(1000).optional(),
  media_url: Joi.string().uri().optional().allow(null, ""),
  comments_enabled: Joi.boolean().optional(),
}).min(1); // require at least one field to update

const createCommentSchema = Joi.object({
  post_id: Joi.number().integer().required(),
  text: Joi.string().min(1).max(1000).required(),
});

const updateCommentSchema = Joi.object({
  text: Joi.string().min(1).max(1000).required(),
});

/**
 * Middleware to validate request body against schema
 * @param {Joi.Schema} schema - Joi validation schema
 * @returns {Function} Express middleware function
 */
const validateRequest = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, { abortEarly: false, stripUnknown: true });

    if (error) {
      return res.status(400).json({
        error: "Validation failed",
        details: error.details.map((detail) => detail.message),
      });
    }

    req.validatedData = value;
    next();
  };
};

module.exports = {
  userRegistrationSchema,
  userLoginSchema,
  createPostSchema,
  updatePostSchema,
  createCommentSchema,
  updateCommentSchema,
  validateRequest,
};
