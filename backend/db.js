const mysql = require("mysql2");

const db = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "Venky@123",
    database: "trading_app"
});

module.exports = db.promise();