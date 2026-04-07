import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Places from "./pages/Places.jsx";
import AddPlace from "./pages/AddPlace.jsx";
import PlaceDetails from "./pages/PlaceDetails.jsx";
import Recommend from "./pages/Recommend.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Profile from "./pages/Profile.jsx";
import RequireAuth from "./components/RequireAuth.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/places" element={<Places />} />
          <Route path="/places/new" element={<AddPlace />} />
          <Route path="/places/:id" element={<PlaceDetails />} />
          <Route
            path="/recommend"
            element={
              <RequireAuth>
                <Recommend />
              </RequireAuth>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="/profile"
            element={
              <RequireAuth>
                <Profile />
              </RequireAuth>
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
