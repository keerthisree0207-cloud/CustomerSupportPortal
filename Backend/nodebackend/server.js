require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const commentRoutes =
require("./routes/commentRoutes");

const app = express();

connectDB();

app.use(cors());

app.use(express.json());

app.use("/comments",
        commentRoutes);

const PORT =
process.env.PORT || 3000;

app.listen(PORT,()=>{

    console.log(
        `Server Running On Port ${PORT}`
    );

});