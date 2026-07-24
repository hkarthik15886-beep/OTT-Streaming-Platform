import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/history.css";
import Navbar from "../components/navbar";

function History() {

    const [history, setHistory] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {

        getHistory();

    }, []);

    const getHistory = async () => {

        try {

            const token = localStorage.getItem("token");
            console.log("Token:", token);
            const response = await fetch(
                "http://127.0.0.1:8000/api/watchhistory/",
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

                setHistory(data.history);

            } else {

                alert(data.message);

            }

        } catch (error) {

            console.log(error);

        }

    };
    return (

        <div>

            <Navbar />

            <div className="history-container">

                <h1>📜 Watch History</h1>

                {history.length === 0 ? (

                    <h2 className="empty">
                        No watch history found.
                    </h2>

                ) : (

                    history.map((item) => (

                        <div
                            className="history-card"
                            key={item.id}
                        >

                            <img
                                src={
                                    item.thumbnail
                                        ? `http://127.0.0.1:8000${item.thumbnail}`
                                        : "https://via.placeholder.com/120x150?text=No+Image"
                                }
                                alt={item.movie_title}
                            />

                            <div className="history-info">

                                <h3>{item.movie_title}</h3>

                                <p>{item.category}</p>

                                <span>
                                    Watched on:{" "}
                                    {new Date(item.watched_at).toLocaleDateString()}
                                </span>

                            </div>

                            <button
                                className="watch-again"
                                onClick={() => navigate(`/watch/${item.movie}`)}
                            >
                                ▶ Watch Again
                            </button>

                        </div>

                    ))

                )}

            </div>

        </div>

    );

}

export default History;