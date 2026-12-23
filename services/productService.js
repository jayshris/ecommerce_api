// Get all products
const getAllProducts = () => {
    return "Fetching all products";
};

// Get single product by ID
const getProductById = (id) => {
    return `Fetching product with ID: ${id}`;
};

// Add a new product
const addProduct = (productData) => {
    return "Adding a new product";
};

module.exports = {
    getAllProducts,
    getProductById,
    addProduct
};