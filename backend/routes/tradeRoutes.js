const express = require("express");

const router = express.Router();

const {
    getStocks,
    buyStock,
    getPurchasedStocks
} = require("../controllers/tradeController");

// Get All Stocks
router.get("/stocks", getStocks);

// Buy Stock
router.post("/buy", buyStock);

// Get Purchased Stocks
router.get(
    "/purchased/:userId",
    getPurchasedStocks
);

module.exports = router;