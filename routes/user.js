const router = require("express").Router();
const UserController = require("../controllers/user.js");
const { authenticate } = require("../middleware/auth.js");

router.post("/login", UserController.login);
router.post("/register", UserController.register);
router.get("/details", authenticate, UserController.details);

module.exports = router;
