import "./../styles/StockCard.css";

function StockCard({ title, value }) {

    return (

        <div className="stock-card">

            <h3>{title}</h3>

            <p>{value}</p>

        </div>

    );
}

export default StockCard;