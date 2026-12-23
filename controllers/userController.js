// Fetch all products
exports.getAllUsers = (req, res) => {
    res.send("Fetching all users");
};

// Fetch product by ID
exports.getUserById = (req, res) => {
    res.send(`Fetching user with ID: ${req.params.id}`);
};

// Add a new product
exports.addUser = (req, res) => {
    res.send("Adding a new user");
};