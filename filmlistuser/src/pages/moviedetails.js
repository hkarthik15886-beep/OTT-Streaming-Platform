import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/moviedetails.css";

function MovieDetails() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [movie, setMovie] = useState(null);

    useEffect(() => {

        getMovie();

    }, []);

    const getMovie = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await fetch(
                `http://127.0.0.1:8000/api/movie/${id}/`,
                {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Token ${token}`
                    }
                }
            );
            console.log(response);

            const data = await response.json();

            if (data.success) {

                setMovie(data.movie);

            } else {

                alert(data.message);

            }

        } catch (error) {

            console.log(error);

        }

    };

    const addToWatchList = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await fetch(
                "http://127.0.0.1:8000/api/watchlist/add/",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Token ${token}`
                    },
                    body: JSON.stringify({
                        movie_id: movie.id
                    })
                }
            );

            const data = await response.json();

            alert(data.message);

        } catch (error) {

            console.log(error);

        }

    };

    if (!movie) {

        return <h2>Loading...</h2>;

    }

    return (

        <div className="movie-container">

            <div className="movie-poster">

                <img
                    src={
                        movie.thumbnail
                            ? `http://127.0.0.1:8000${movie.thumbnail}`
                            : "https://via.placeholder.com/350x500?text=No+Image"
                    }
                    alt={movie.title}
                />

            </div>

            <div className="movie-info">

                <h1>🎬 {movie.title}</h1>

                <div className="movie-meta">

                    <span>{movie.category}</span>

                    <span>{movie.views} Views</span>

                </div>

                <p className="description">

                    {movie.description}

                </p>

                <div className="stats">

                    <div className="stat-card">

                        <h3>{movie.views}</h3>

                        <p>Views</p>

                    </div>

                    <div className="stat-card">

                        <h3>{movie.category}</h3>

                        <p>Category</p>

                    </div>

                </div>

                <div className="buttons">

                    <button
                        className="watch-btn"
                        onClick={() => navigate(`/watch/${movie.id}`)}
                    >
                        ▶ Watch Movie
                    </button>

                    <button
                        className="like-btn"
                        onClick={addToWatchList}
                    >
                        ❤️ Add to Watchlist
                    </button>

                    <button
                        className="back-btn"
                        onClick={() => navigate("/home")}
                    >
                        ← Back
                    </button>

                </div>

            </div>

        </div>

    );

}

export default MovieDetails;