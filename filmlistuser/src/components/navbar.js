import "../styles/navbar.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Navbar() {

    const navigate = useNavigate();
    const [showModal, setShowModal] = useState(false);

    const logout = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await fetch(
                "http://127.0.0.1:8000/api/logout/",
                {
                    method: "POST",
                    headers: {
                        "Authorization": `Token ${token}`
                    }
                }
            );

            const data = await response.json();

            alert(data.message);

        } catch (error) {

            console.log(error);

        }

        // Remove stored user data
        localStorage.clear();

        // Go to login page
        navigate("/");

    };

    return (

        <nav className="navbar">

            <div className="logo">
                🎬 MOVIE TIME
            </div>

            <ul className="nav-links">

                <li>
                    <Link to="/home">Home</Link>
                </li>

                <li>
                    <Link to="/watchhistory">Watch History</Link>
                </li>

                <li>
                    <Link to="/watchlist">Watchlist</Link>
                </li>

                <li>
                    <Link to="/profile">Profile</Link>
                </li>

            </ul>

            <button
              className="logout-btn"
              onClick={() => setShowModal(true)}
>
               Logout
            </button>

        </nav>
    );
    {
    showModal && (

        <div className="modal-overlay">

            <div className="logout-modal">

                <h2>Logout</h2>

                <p>
                    Are you sure you want to logout?
                </p>

                <div className="modal-buttons">

                    <button
                        className="cancel-btn"
                        onClick={() => setShowModal(false)}
                    >
                        Cancel
                    </button>

                    <button
                        className="confirm-btn"
                        onClick={logout}
                    >
                        Logout
                    </button>

                </div>

            </div>

        </div>

    )
}
}

export default Navbar;