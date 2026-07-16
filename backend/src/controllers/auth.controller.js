const authService = require("../services/auth.service");

// Controller function to handle admin registration
const register = async (req, res) => {
    const result = await authService.registerAdmin(req.body);

    res.status(result.statusCode).json(result);
};

// to verify the email of the admin after registration
const verifyEmail = async (req, res) => {
    const { token } = req.query;

    const result = await authService.verifyEmail(token);

    res.status(result.statusCode).json(result);
};


module.exports = {
    register,
    verifyEmail,
};