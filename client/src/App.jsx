import { createContext, useEffect, useMemo, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import EventDetailsPage from "./pages/EventDetailsPage";
import CreateEventPage from "./pages/CreateEventPage";
import BookingsPage from "./pages/BookingsPage";
import api, { setAuthToken } from "./api";

export const AuthContext = createContext(null);

function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("eventBookingUser");
    const storedToken = localStorage.getItem("eventBookingToken");

    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
      setToken(storedToken);
      setAuthToken(storedToken);
    }
  }, []);

  const authState = useMemo(
    () => ({ user, token, setAuth, logout }),
    [user, token]
  );

  function setAuth(userData, authToken) {
    localStorage.setItem("eventBookingUser", JSON.stringify(userData));
    localStorage.setItem("eventBookingToken", authToken);
    setUser(userData);
    setToken(authToken);
    setAuthToken(authToken);
  }

  function logout() {
    localStorage.removeItem("eventBookingUser");
    localStorage.removeItem("eventBookingToken");
    setUser(null);
    setToken(null);
    setAuthToken(null);
  }

  return (
    <AuthContext.Provider value={authState}>
      <BrowserRouter>
        <Navbar />
        <main className="app-shell">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/events/:id" element={<EventDetailsPage />} />
            <Route path="/create-event" element={user?.role === "admin" ? <CreateEventPage /> : <Navigate to="/" />} />
            <Route path="/bookings" element={user ? <BookingsPage /> : <Navigate to="/login" />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </BrowserRouter>
    </AuthContext.Provider>
  );
}

export default App;
