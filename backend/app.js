const express = require("express"); //import express
const cors = require("cors");  //import cors 
require("dotenv").config(); //import env file 
const app = express();

const {PORT = 3000} = process.env;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hello World");
});

app.listen(PORT, () => {
    console.log("Server running on port:", PORT);
});