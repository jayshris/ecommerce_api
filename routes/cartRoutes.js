const express = require("express");

const router = express.Router();

const cartController = require("../controllers/cartController");

// GET - Fetch cart items for a user
router.get("/:userId", cartController.getCartByUserId);

// POST - Add product to user's cart
router.post("/:userId", cartController.addProductByUserId);

module.exports = router;