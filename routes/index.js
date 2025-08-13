const express = require('express');
const router = express.Router();
const userController = require('../controllers/TaskController');

router.get('/tasks', userController.getAllTasks);
router.post('/tasks', userController.createTask);

module.exports = router;
