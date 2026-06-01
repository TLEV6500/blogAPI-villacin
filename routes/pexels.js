import { createClient } from "pexels";
const pexels = createClient(import.meta.env.PEXELS_API_KEY);

const router = require("express").Router();

router.get("/", async (req, res) => {});

export default router;
