const router = require("express").Router();
const axios = require("axios");
const { URL } = require("url");

const ALLOWED_HOSTS = new Set(["images.pexels.com", "images.pexels.com"]);

router.get("/", async (req, res) => {
    try {
        const imageUrl = req.query.url;
        if (!imageUrl) {
            return res.status(400).send("URL query parameter is required");
        }

        let parsed;
        try {
            parsed = new URL(imageUrl);
        } catch (err) {
            return res.status(400).send("Invalid URL");
        }

        if (!["http:", "https:"].includes(parsed.protocol)) {
            return res.status(400).send("Only http(s) URLs are allowed");
        }

        if (!ALLOWED_HOSTS.has(parsed.hostname)) {
            return res.status(403).send("Host not allowed");
        }

        const response = await axios({
            method: "get",
            url: imageUrl,
            responseType: "stream",
            // optionally set a short timeout
            timeout: 10000,
        });

        res.status(response.status);
        if (response.headers["content-type"]) {
            res.setHeader("Content-Type", response.headers["content-type"]);
        }
        if (response.headers["content-length"]) {
            res.setHeader("Content-Length", response.headers["content-length"]);
        }

        response.data.pipe(res);
    } catch (error) {
        console.error("Proxy error:", error.message);
        if (error.response) {
            res.status(error.response.status).send(
                "Failed to fetch the remote image",
            );
        } else {
            res.status(500).send("Failed to fetch the remote image");
        }
    }
});

module.exports = router;
