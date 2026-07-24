import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/home.css";
import Navbar from "../components/navbar";
import SearchBar from "../components/searchbar";

function Home() {

    const [movies, setMovies] = useState([]);

    const [latestMovies, setLatestMovies] = useState([]);

    const [currentSlide, setCurrentSlide] = useState(0);

    const navigate = useNavigate();

    useEffect(() => {

        getMovies();

    }, []);

    const getMovies = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await fetch(
                "http://127.0.0.1:8000/api/home/movies/",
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

            setMovies(data.movies);

            setLatestMovies(data.latest_movies);

            

            } else {

                alert(data.message);

            }

        } catch (error) {

            console.log(error);

        }

    };
    useEffect(() => {

    if (latestMovies.length === 0) return;

    const interval = setInterval(() => {

        setCurrentSlide((prev) =>
            (prev + 1) % latestMovies.length
        );

    }, 5000);

    return () => clearInterval(interval);

}, [latestMovies]);

    return (

        <div className="home">

            <Navbar />

{/* Hero Slider */}

{latestMovies.length > 0 && (

<section
    className="hero"
    style={{
        backgroundImage: `url(http://127.0.0.1:8000${latestMovies[currentSlide].thumbnail})`,
        backgroundSize: "cover",
        backgroundPosition: "center"
    }}
>

    <div className="overlay"></div>

    <div className="hero-content">

        <h1>

            {latestMovies[currentSlide].title}

        </h1>

        

        <p>

        {latestMovies[currentSlide].description.length > 150
        ? latestMovies[currentSlide].description.substring(0, 150) + "..."
        : latestMovies[currentSlide].description
        }

        </p>

        <button
            className="watch-btn"
            onClick={() =>
                navigate(`/moviedetails/${latestMovies[currentSlide].id}`)
            }
        >

            ▶ Watch Now

        </button>
        {/* <div className="slider-buttons">

    <button
        className="slider-btn"
        onClick={() =>
            setCurrentSlide(
                currentSlide === 0
                    ? latestMovies.length - 1
                    : currentSlide - 1
            )
        }
    >

        ◀

    </button>

    <button
        className="slider-btn"
        onClick={() =>
            setCurrentSlide(
                (currentSlide + 1) % latestMovies.length
            )
        }
    >

        ▶

    </button> */}
    <div className="slider-dots">

    {latestMovies.map((movie, index) => (

        <span
            key={movie.id}
            className={
                index === currentSlide
                    ? "dot active-dot"
                    : "dot"
            }
            onClick={() => setCurrentSlide(index)}
        >

            ●

        </span>

    ))}

</div>

</div>

    {/* </div> */}

</section>

)}

            {/* Search */}

            <div className="search-section">
                <SearchBar />
            </div>

            {/* Movies */}

            <section className="movie-section">

                <div className="section-header">

                    <h2>🎬 Movies</h2>

                </div>

                <div className="movie-grid">

                    {movies.map((movie) => (

                        <div
                            className="movie-card"
                            key={movie.id}
                            onClick={() => navigate(`/moviedetails/${movie.id}`)}
                        >

                            <img
                                src={
                                    movie.thumbnail
                                        ? `http://127.0.0.1:8000${movie.thumbnail}`
                                        : "https://via.placeholder.com/200x280?text=No+Image"
                                }
                                alt={movie.title}
                            />

                            <div className="movie-info">

                                <h3>{movie.title}</h3>

                                <p>{movie.category}</p>

                                <p>{movie.views} Views</p>

                            </div>

                        </div>

                    ))}

                </div>

            </section>

            <footer>

                <h3>MOVIE TIME</h3>

                <p>Unlimited Entertainment Anytime, Anywhere.</p>

                <p>© 2026 MovieTime. All Rights Reserved.</p>

            </footer>

        </div>

    );

}

export default Home;