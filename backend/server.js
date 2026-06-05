const express = require("express");
const cors = require("cors");
const db = require("./db");
const tradeRoutes = require("./routes/tradeRoutes");

const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/trade", tradeRoutes);

db.query("SELECT 1")
    .then(() => {
        console.log("MySQL Connected Successfully");
    })
    .catch((err) => {
        console.log("Database Error:", err);
    });

app.listen(5000, () => {
    console.log("Server Running on Port 5000");
});