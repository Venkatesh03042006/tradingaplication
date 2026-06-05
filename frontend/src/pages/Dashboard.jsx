import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import Navbar from "../components/Navbar";
import StockCard from "../components/StockCard";

import "../styles/Dashboard.css";

function Dashboard() {

    const navigate = useNavigate();

    const [stocks, setStocks] = useState([]);
    const [selectedStock, setSelectedStock] = useState("");
    const [purchasedStocks, setPurchasedStocks] = useState([]);

    // Load purchased stocks
    const loadPurchasedStocks = async () => {

        try {

            const userId =
                localStorage.getItem("userId");

            const res = await axios.get(
                `http://localhost:5000/api/trade/purchased/${userId}`
            );

            setPurchasedStocks(res.data);

        } catch (error) {

            console.log(error);

        }
    };

    // Check if stock already purchased
    const isPurchased = (stockId) => {

        return purchasedStocks.some(
            (stock) =>
                Number(stock.stock_id) === Number(stockId)
        );
    };

    useEffect(() => {

        const token =
            localStorage.getItem("token");

        if (!token) {

            navigate("/");
            return;

        }

        axios
            .get(
                "http://localhost:5000/api/trade/stocks"
            )
            .then((res) => {

                setStocks(res.data);

            })
            .catch((err) => {

                console.log(err);

            });

        loadPurchasedStocks();

    }, []);

    // Buy Stock
    const buyStock = async () => {

        if (!selectedStock) {

            alert("Please select a stock");
            return;

        }

        try {

            const userId =
                localStorage.getItem("userId");

            const res = await axios.post(
                "http://localhost:5000/api/trade/buy",
                {
                    userId,
                    stockId: selectedStock
                }
            );

            alert(res.data.message);

            loadPurchasedStocks();

        } catch (error) {

            if (error.response) {

                alert(
                    error.response.data.message
                );

            } else {

                alert("Server Error");

            }
        }
    };

    // Logout
    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("userId");

        navigate("/");
    };

    return (

        <div className="dashboard">

            <Navbar logout={logout} />

            <div className="cards">

                <StockCard
                    title="Purchased Stocks"
                    value={purchasedStocks.length}
                />

                <StockCard
                    title="Portfolio Status"
                    value="Active"
                />

            </div>

            <div className="trade-section">

                <h2>Buy Stocks</h2>

                <select
                    value={selectedStock}
                    onChange={(e) =>
                        setSelectedStock(
                            e.target.value
                        )
                    }
                >

                    <option value="">
                        Select Stock
                    </option>

                    {stocks.map((stock) => (

                        <option
                            key={stock.id}
                            value={stock.id}
                            disabled={
                                isPurchased(
                                    stock.id
                                )
                            }
                        >
                            {stock.stock_name}
                            {
                                isPurchased(
                                    stock.id
                                )
                                    ? " (Purchased)"
                                    : ""
                            }
                        </option>

                    ))}

                </select>

                <br />
                <br />

                <button
                    className="buy-btn"
                    onClick={buyStock}
                    disabled={
                        !selectedStock ||
                        isPurchased(
                            selectedStock
                        )
                    }
                >
                    Buy Stock
                </button>

            </div>

            <div className="history">

                <h2>Purchase History</h2>

                <table>

                    <thead>

                        <tr>

                            <th>
                                Stock Name
                            </th>

                            <th>
                                Purchase Date
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {purchasedStocks.length === 0 ? (

                            <tr>

                                <td
                                    colSpan="2"
                                >
                                    No Stocks Purchased Yet
                                </td>

                            </tr>

                        ) : (

                            purchasedStocks.map(
                                (stock) => (

                                    <tr
                                        key={
                                            stock.id
                                        }
                                    >

                                        <td>
                                            {
                                                stock.stock_name
                                            }
                                        </td>

                                        <td>
                                            {
                                                new Date(
                                                    stock.purchase_date
                                                ).toLocaleString()
                                            }
                                        </td>

                                    </tr>

                                )
                            )

                        )}

                    </tbody>

                </table>

            </div>

        </div>

    );
}

export default Dashboard;