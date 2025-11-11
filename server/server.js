// require specific npm packages
const express = require("express");
const cors = require("cors");
const path = require("path");
const mongoose = require("mongoose");
const usersRouter = require("./routes/users");
const usersRouter2 = require("./routes/upload");


const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
// this express.json() takes the place of body-parser

// MongoDB Connection
mongoose.connect("mongodb://localhost:27017/bfr_capstone", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});
mongoose.connection.once("open", () => {
    console.log("Connected to MongoDB.");
});
// We are using mongoose to connect our server to our database

app.use("/api/users", usersRouter);
app.use("/api/upload", usersRouter2);


app.listen(PORT, () => {
    console.log(`Server is listening on ${PORT}`)
});