const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(cors());

const userRouter = require("./routes/user");
app.use("/user", userRouter);
const postRouter = require("./routes/post");
app.use("/post", postRouter);
const pexelsRouter = require("./routes/pexels");
app.use("/pexels", pexelsRouter);
const errorHandler = require("./middleware/error");

app.use(errorHandler);

const PORT = process.env.PORT || 4000;
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.log(err));
