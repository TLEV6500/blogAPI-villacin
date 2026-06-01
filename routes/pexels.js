const { createClient } = require("pexels");
const pexels = createClient(process.env.PEXELS_API_KEY);

const router = require("express").Router();

router.get("/random", async (req, res) => {
    const photo = await pexels.photos.random();
    res.json(photo);
});

router.get("/photos/:id", async (req, res) => {
    const { id } = req.params;
    const photo = await pexels.photos.show({ id });
    res.json(photo);
});

module.exports = router;
