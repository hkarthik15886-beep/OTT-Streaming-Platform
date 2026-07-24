import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/login";
import Signup from "./pages/signup";
import Home from "./pages/home";
import MovieDetails from "./pages/moviedetails";
import WatchMovie from "./pages/watchmovie";
import History from "./pages/watchhistory";
import Profile from "./pages/profile";
import ChangePassword from "./pages/changepassword";
import EditProfile from "./pages/editprofile";
import WatchList from "./pages/watchlist";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/signup"
          element={<Signup />}
        />

        <Route
          path="/home"
          element={<Home />}
        />

        <Route
          path="/moviedetails/:id"
          element={<MovieDetails />}
        />

        {/* <Route
          path="/watchmovie"
          element={<WatchMovie />}
        /> */}
        <Route path="/watch/:id" element={<WatchMovie />} />

        <Route
          path="/watchhistory"
          element={<History />}
        />

        <Route
          path="/profile"
          element={<Profile />}
        />

        <Route
          path="/changepassword"
          element={<ChangePassword />}
        />

        <Route
          path="/editprofile"
          element={<EditProfile />}
        />

        <Route
          path="/watchlist"
          element={<WatchList />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;