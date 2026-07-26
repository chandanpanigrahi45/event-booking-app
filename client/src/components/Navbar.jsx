import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../App";

function Navbar() {
  const { user, logout } = useContext(AuthContext) || {};

  return (
    <header className="navbar">
      <Link className="brand" to="/">
        Event Booking
      </Link>
      <nav>
        <Link to="/">Home</Link>
        {user ? (
          <>
            <Link to="/bookings">My Bookings</Link>
            {user.role === "admin" ? <Link to="/create-event">Create Event</Link> : null}
            <button className="button secondary" type="button" onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <> 
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
