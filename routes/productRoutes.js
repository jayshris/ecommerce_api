const express = require("express");

const router = express.Router();

const productController = require("../controllers/productController");

// GET all products
router.get("/", productController.getAllProducts);

// GET product by ID
router.get("/:id", productController.getProductById);

// POST a new product
router.post("/", productController.addProduct); 

module.exports = router;