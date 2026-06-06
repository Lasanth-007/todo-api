const express = require('express');
const router = express.Router();
const { validateTodo } = require('../middleware/validate');
const {
    getTodos,
    getTodo,
    createTodo,
    updateTodo,
    deleteTodo
} = require('../controllers/todo.controller');

router.get('/', getTodos);
router.get('/:id', getTodo);
router.post('/', validateTodo, createTodo);
router.put('/:id', validateTodo, updateTodo);
router.delete('/:id', deleteTodo);

module.exports = router;