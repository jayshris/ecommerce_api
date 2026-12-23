const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// GET - Fetch all users
router.get("/", userController.getAllUsers);

// POST - Add a new user
router.post("/", userController.addUser);

// GET - Fetch user by ID
router.get("/:id", userController.getUserById);

module.exports = router;