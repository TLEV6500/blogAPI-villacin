const router = require("express").Router();
const PostController = require("../controllers/post.js");

router.post("/", PostController.createPost);
router.get("{/:id}", PostController.getPost);
router.put("/:id", PostController.updatePost);
router.delete("/:id", PostController.deletePost);

module.exports = router;
