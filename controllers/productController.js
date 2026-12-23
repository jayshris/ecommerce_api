// Fetch all products
exports.getAllProducts = (req, res) => {
    res.send("Fetching all products");
};

// Fetch product by ID
exports.getProductById = (req, res) => {
    res.send(`Fetching product with ID: ${req.params.id}`);
};

// Add a new product
exports.addProduct = (req, res) => {
    res.send("Adding a new product");
};