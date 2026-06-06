const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true,
        maxlength: [100, 'Title cannot be more than 100 characters']
    },
    tags: {
        type: [String],
        default: []
    },
    status: {
        type: String,
        enum: ['todo', 'doing', 'done'],
        default: 'todo'
    }
}, {
    timestamps: true // adds createdAt and updatedAt
});

module.exports = mongoose.model('Todo', todoSchema);