import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/navbar";
import "../styles/profile.css";

function Profile() {

    const [profile, setProfile] = useState(null);
    const [moviesWatched, setMoviesWatched] = useState(0);
    const [favorites, setFavorites] = useState(0);

    useEffect(() => {
        getProfile();
    }, []);

    const getProfile = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await fetch(
                "http://127.0.0.1:8000/api/profile/",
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

                setProfile(data.profile);
                setMoviesWatched(data.movies_watched);
                setFavorites(data.favorites);

            } else {

                alert(data.message);

            }

        } catch (error) {

            console.log(error);

        }

    };

    if (!profile) {

        return <h2>Loading...</h2>;

    }

    return (

        <div>

            <Navbar />

            <div className="profile-container">

                <img
                    src={
                        profile.profile_image
                            ? `http://127.0.0.1:8000${profile.profile_image}`
                            : "https://via.placeholder.com/150"
                    }
                    alt="Profile"
                    className="profile-image"
                />

                <h2>{profile.full_name}</h2>

                <p className="email">
                    {localStorage.getItem("email")}
                </p>

                <div className="stats">

                    <div className="stat-box">
                        <h3>{moviesWatched}</h3>
                        <p>Movies Watched</p>
                    </div>

                    <div className="stat-box">
                        <h3>{favorites}</h3>
                        <p>Favorites</p>
                    </div>

                    <div className="stat-box">
                        <h3>{profile.joined_date}</h3>
                        <p>Joined</p>
                    </div>

                </div>

                <div className="button-group">

                    <Link to="/editprofile">

                        <button className="edit-btn">
                            Edit Profile
                        </button>

                    </Link>

                    <Link to="/changepassword">

                        <button className="password-btn">
                            Change Password
                        </button>

                    </Link>

                </div>

            </div>

        </div>

    );

}

export default Profile;