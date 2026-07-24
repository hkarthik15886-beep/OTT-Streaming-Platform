import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/watchmovie.css";

function WatchMovie() {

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
                `http://127.0.0.1:8000/api/watch_movie/${id}/`,
                {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Token ${token}`
                    }
                }
            );

            const data = await response.json();
            console.log(data);

            if (data.success) {

                setMovie(data);

            } else {

                alert(data.message);

            }

        } catch (error) {

            console.log(error);

        }

    };

    if (!movie) {

        return <h2>Loading...</h2>;

    }
    console.log(movie);
    return (

        <div className="watch-container">

            <h1>🎬 {movie.title}</h1>

            <video
                controls
                className="movie-player"
            >

                <source
                    src={`http://127.0.0.1:8000${movie.video_url}`}
                    type="video/mp4"
                />

                Your browser does not support video.

            </video>

            <div className="movie-info">

                <h3>About Movie</h3>

                <p>

                    {movie.description}

                </p>

                <div className="details">

                    <div className="detail-card">

                        <h4>👁 Views</h4>

                        <p>{movie.views}</p>

                    </div>

                </div>

                <div className="buttons">

                    <button className="like-btn">

                        ❤️ Like

                    </button>

                    <button
                        className="back-btn"
                        onClick={() => navigate(-1)}
                    >

                        ⬅ Back

                    </button>

                </div>

            </div>

        </div>

    );

}

export default WatchMovie;