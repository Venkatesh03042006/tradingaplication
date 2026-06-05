const db = require("../db");

// Get All Stocks
const getStocks = async (req, res) => {
    try {

        const [stocks] = await db.query(
            "SELECT * FROM stocks"
        );

        res.json(stocks);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });

    }
};

// Buy Stock
const buyStock = async (req, res) => {

    try {

        const { userId, stockId } = req.body;

        if (!userId || !stockId) {
            return res.status(400).json({
                message: "User ID and Stock ID are required"
            });
        }

        const [existing] = await db.query(
            `
            SELECT *
            FROM trades
            WHERE user_id = ?
            AND stock_id = ?
            `,
            [userId, stockId]
        );

        if (existing.length > 0) {

            return res.status(400).json({
                message: "Stock already purchased"
            });

        }

        await db.query(
            `
            INSERT INTO trades
            (
                user_id,
                stock_id,
                purchase_date
            )
            VALUES (?, ?, NOW())
            `,
            [userId, stockId]
        );

        res.status(201).json({
            message: "Stock Purchased Successfully"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });

    }
};

// Get Purchased Stocks
const getPurchasedStocks = async (req, res) => {

    try {

        const { userId } = req.params;

        const [stocks] = await db.query(
            `
            SELECT
                trades.id,
                trades.stock_id,
                stocks.stock_name,
                trades.purchase_date
            FROM trades
            INNER JOIN stocks
            ON trades.stock_id = stocks.id
            WHERE trades.user_id = ?
            ORDER BY trades.purchase_date DESC
            `,
            [userId]
        );

        res.json(stocks);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });

    }
};

module.exports = {
    getStocks,
    buyStock,
    getPurchasedStocks
};