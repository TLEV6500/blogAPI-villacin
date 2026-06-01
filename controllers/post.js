const Post = require("../models/Post.js");

module.exports.createPost = async (req, res) => {
    if (!req.user) {
        return res.status(401).json({ message: "Unauthorized" });
    }
    if (!req.body || !req.body.title || !req.body.content) {
        return res
            .status(400)
            .json({ message: "Title and content are required" });
    }
    const { title, content } = req.body;
    const post = new Post({ title, content, author: req.user.id });
    await post.save();
    res.status(201).json({
        message: "Post created successfully",
        post,
    });
};

module.exports.getPost = async (req, res) => {
    let posts = null;
    if (req.params.id) posts = [await Post.findById(req.params.id).lean()];
    else posts = await Post.find().lean();

    console.log("posts", posts);

    if (!posts || posts.length === 0) {
        return res.status(404).json({ message: "No post found" });
    }
    res.status(200).json({
        message: "Posts found",
        posts,
    });
};

module.exports.updatePost = async (req, res) => {
    if (!req.user) {
        return res.status(401).json({ message: "Unauthorized" });
    }
    if (!req.params.id) {
        return res.status(400).json({ message: "Post ID is required" });
    }
    const post = await Post.findById(req.params.id);
    if (!post) {
        return res.status(404).json({ message: "Post not found" });
    }
    if (post.author.toString() !== req.user.id) {
        return res.status(403).json({ message: "Forbidden" });
    }
    if (!req.body || (!req.body.title && !req.body.content)) {
        return res
            .status(400)
            .json({ message: "Title or content is required" });
    }
    const { title, content } = req.body;
    await Post.findByIdAndUpdate(
        req.params.id,
        title && content ? { title, content } : title ? { title } : { content },
    );
    res.status(200).json({ message: "Post updated successfully" });
};

module.exports.deletePost = async (req, res) => {
    if (!req.user) {
        return res.status(401).json({ message: "Unauthorized" });
    }
    if (!req.params.id) {
        return res.status(400).json({ message: "Post ID is required" });
    }
    const post = await Post.findById(req.params.id);
    if (!post) {
        return res.status(404).json({ message: "Post not found" });
    }
    if (post.author.toString() !== req.user.id) {
        return res.status(403).json({ message: "Forbidden" });
    }
    await Post.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Post deleted successfully" });
};
