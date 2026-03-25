const express = require("express");
const cryptoRoutes = require("./routes/cryptoRoutes");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api", cryptoRoutes);

module.exports = app;