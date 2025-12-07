const Joi = require('joi');

const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });

    if (error) {
      const errors = error.details.map(detail => detail.message);
      return res.status(400).json({ 
        message: 'Validation failed', 
        errors 
      });
    }

    next();
  };
};

// Validation schemas
const schemas = {
  register: Joi.object({
    username: Joi.string().min(3).max(30).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    fullName: Joi.string().max(100).optional()
  }),

  login: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
  }),

  updateProfile: Joi.object({
    fullName: Joi.string().max(100).optional(),
    bio: Joi.string().max(200).optional(),
    username: Joi.string().min(3).max(30).optional()
  }),

  createPost: Joi.object({
    text: Joi.string().max(500).required(),
    image: Joi.string().uri().optional(),
    parentPost: Joi.string().optional()
  }),

  updatePost: Joi.object({
    text: Joi.string().max(500).optional(),
    image: Joi.string().uri().optional()
  }),

  createComment: Joi.object({
    text: Joi.string().max(300).required(),
    parentComment: Joi.string().optional()
  }),

  sendMessage: Joi.object({
    text: Joi.string().max(1000).required()
  })
};

module.exports = { validate, schemas };
