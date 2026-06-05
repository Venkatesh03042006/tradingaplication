import "./../styles/Navbar.css";

function Navbar({ logout }) {

    return (

        <nav className="navbar">

            <div className="logo">

                TradePro

            </div>

            <button
                className="logout-btn"
                onClick={logout}
            >
                Logout
            </button>

        </nav>

    );
}

export default Navbar;