const { sendErrorResponse } = require('../utils/response');

// Fetch all products
exports.getAllUsers = (req, res) => {
    res.send("Fetching all users");
};

// Fetch product by ID
exports.getUserById = (req, res) => {
    const user = req.params.id;

    if(user < 1) { 
        return sendErrorResponse(res,{message: "User ID is required", statusCode: 400});
    }

    res.send(`Fetching user with ID: ${user}`);
};

// Add a new product
exports.addUser = (req, res) => {
    res.send("Adding a new user");
};