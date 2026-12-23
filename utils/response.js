const sendErrorResponse = (res, error) => {
    res.status(error.statusCode).json({ 
        message: error.message,
        status: false 
    });
}

module.exports = {
    sendErrorResponse
};