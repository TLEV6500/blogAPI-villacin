module.exports.authenticate = (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1];
    // console.log("Authenticating token: ", token);
    if (!token) {
        return res.status(401).json({ message: "Unauthorized" });
    }
    req.user = {
        token,
    };
    next();
};
