const User = require("../models/User");
const { hashPassword, comparePassword } = require("../utils/password.js");
const { generateToken, verifyToken } = require("../utils/jwt");

module.exports.login = async (req, res) => {
    if (!req.body) {
        return res.status(400).json({ message: "Bad Request" });
    }

    const { email, username, password } = req.body;
    if ((!email && !username) || !password) {
        return res.status(400).json({ message: "Bad Request" });
    }

    const user = await User.findOne({ $or: [{ email }, { username }] }).lean();
    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    if (!(await comparePassword(password, user.password))) {
        // console.log(password, user.password);
        return res.status(401).json({ message: "Unauthorized" });
    }

    const token = generateToken(user);

    return res.status(200).json({
        token,
        message: "Logged in successfully",
    });
};

module.exports.register = async (req, res) => {
    if (!req.body) {
        return res.status(400).json({ message: "Bad Request" });
    }

    const { username, email, password } = req.body;
    if (!username || !email || !password) {
        return res.status(400).json({ message: "Bad Request" });
    }

    const hashedPassword = await hashPassword(password);
    const user = new User({ username, email, password: hashedPassword });
    await user.save();

    return res.status(200).json({
        message: "Registered successfully",
    });
};

module.exports.details = async (req, res) => {
    // console.log("User details: ", req.user);
    const { id: userId } = verifyToken(req.user.token);
    const user = await User.findById(userId).lean();
    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
        message: "OK",
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
            isAdmin: user.isAdmin,
        },
    });
};
