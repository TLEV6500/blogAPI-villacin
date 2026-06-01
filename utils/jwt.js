const jwt = require("jsonwebtoken");

module.exports.generateToken = (user) => {
    if (!user || !user._id || !user.username || !user.email)
        throw new Error("Invalid user data");
    return jwt.sign(
        { id: user._id, username: user.username, email: user.email },
        process.env.JWT_SECRET,
        { expiresIn: "6h" },
    );
};

module.exports.verifyToken = (token) => {
    return jwt.verify(token, process.env.JWT_SECRET);
};
