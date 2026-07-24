import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/watchlist.css";
import Navbar from "../components/navbar";

function WatchList() {

    const [watchlist, setWatchlist] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {
        getWatchList();
    }, []);

    const getWatchList = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await fetch(
                "http://127.0.0.1:8000/api/watchlist/",
                {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Token ${token}`
                    }
                }
            );

            const data = await response.json();

            if (data.success) {

                setWatchlist(data.watchlist);

            } else {

                alert(data.message);

            }

        } catch (error) {

            console.log(error);

        }

    };

    const removeWatchList = async (watchlistId) => {

        try {

            const token = localStorage.getItem("token");

            const response = await fetch(
                `http://127.0.0.1:8000/api/watchlist/remove/${watchlistId}/`,
                {
                    method: "DELETE",
                    headers: {
                        "Authorization": `Token ${token}`
                    }
                }
            );

            const data = await response.json();

            alert(data.message);

            if (data.success) {

                getWatchList();

            }

        } catch (error) {

            console.log(error);

        }

    };

    return (
        <div>
            <Navbar />
            <div className="watchlist-container">

            <h1>❤️ My Watchlist</h1>

            <div className="movie-grid">

                {watchlist.length === 0 ? (

                    <h2 className="empty">
                        No movies in your watchlist.
                    </h2>

                ) : (

                    watchlist.map((item) => (

                        <div
                            className="movie-card"
                            key={item.id}
                        >

                            <img
                                src={
                                    item.thumbnail
                                        ? `http://127.0.0.1:8000${item.thumbnail}`
                                        : "https://via.placeholder.com/250x350?text=No+Image"
                                }
                                alt={item.movie_title}
                            />

                            <div className="movie-info">

                                <h3>{item.movie_title}</h3>

                                <p>🎭 {item.category}</p>

                                <p>👁 {item.views} Views</p>

                                <button
                                    className="watch-btn"
                                    onClick={() => navigate(`/watch/${item.movie}`)}
                                >
                                    ▶ Watch Now
                                </button>

                                <button
                                    className="remove-btn"
                                    onClick={() => removeWatchList(item.id)}
                                >
                                    🗑 Remove
                                </button>

                            </div>

                        </div>

                    ))

                )}

            </div>

        </div>
        </div>

    );

}

export default WatchList;