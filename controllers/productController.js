const productService = require("../services/productService");

// Get all products
const getAllProducts = (req, res) => {
    const result = productService.getAllProducts();

    res.send(result);
};

// Get product by ID
const getProductById = (req, res) => {
    const id = req.params.id;

    const result = productService.getProductById(id);

    res.send(result);
};

// Add new product
const addProduct = (req, res) => {
    const result = productService.addProduct(req.body);

    res.send(result);
};

module.exports = {
    getAllProducts,
    getProductById,
    addProduct
};