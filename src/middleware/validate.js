const Joi = require('joi');

const todoSchema = Joi.object({
    title: Joi.string().trim().min(1).max(100).required(),
    tags: Joi.array().items(Joi.string()).default([]),
    status: Joi.string().valid('todo', 'doing', 'done').default('todo')
});

const validateTodo = (req, res, next) => {
    const { error } = todoSchema.validate(req.body);
    if (error) {
        return res.status(400).json({
            success: false,
            message: error.details[0].message
        });
    }
    next();
};

module.exports = { validateTodo };