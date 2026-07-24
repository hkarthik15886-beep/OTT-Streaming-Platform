import "../styles/login.css";
import { Link } from "react-router-dom";
import { useState } from "react";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const login = async () => {

        const response = await fetch("http://127.0.0.1:8000/api/login/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        const data = await response.json();

        if (response.ok) {

            localStorage.setItem("user_id", data.user_id);
            localStorage.setItem("name", data.name);
            localStorage.setItem("email", data.email);
            localStorage.setItem("token", data.token);

            alert(data.message);

            window.location.href = "/home";

        } else {

            alert(data.message);
        }
    };
  return (
    <div className="login-page">

    <div className="overlay"></div>

    <div className="login-card">

        <div className="brand">
            <h1>Login </h1>
            <p>Unlimited Movies, Series & Entertainment</p>
        </div>

        <form>

            <div className="input-group">
                <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </div>

            <div className="input-group">
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>

            <button
                type="button"
                className="login-btn"
                onClick={login}
                 >
                 Sign In
            </button>

        </form>

        <div className="divider">
            <span>OR</span>
        </div>

        {/* <div className="social-buttons">
            <button className="google-btn">
                Google
            </button>

            <button className="github-btn">
                GitHub
            </button>
        </div> */}

        <p className="register">
            New here? <Link to="/signup">Signup</Link>
        </p>

    </div>

</div>
  )}

export default Login;