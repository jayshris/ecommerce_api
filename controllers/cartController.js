 // Fetch product by ID
exports.getCartByUserId = (req, res) => {
   res.send(`Fetching cart for user with ID: ${req.params.userId}`);
};

// Add a new product
exports.addProductByUserId = (req, res) => {
     res.send(`Adding product to cart for user with ID: ${req.params.userId}`);
}; 