import { useContext, useEffect, useState } from "react";
import api from "../api";
import { AuthContext } from "../App";

function BookingsPage() {
  const { user } = useContext(AuthContext) || {};
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadBookings = async () => {
      try {
        const response = await api.get("/bookings");
        setBookings(response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load bookings");
      } finally {
        setLoading(false);
      }
    };
    if (user) {
      loadBookings();
    }
  }, [user]);

  if (!user) {
    return <div className="card center">Please sign in to view bookings.</div>;
  }

  if (loading) {
    return <div className="card center">Loading bookings…</div>;
  }

  if (error) {
    return <div className="card alert">{error}</div>;
  }

  return (
    <div>
      <header className="card">
        <h1 className="section-title">Your bookings</h1>
        <p className="small-note">Your reservations are listed below.</p>
      </header>
      {!bookings.length ? (
        <div className="card center">You haven't booked any events yet.</div>
      ) : (
        <div className="grid grid-3">
          {bookings.map((booking) => (
            <article key={booking._id} className="card">
              <h2>{booking.event?.title || "Event details"}</h2>
              <p>{booking.event?.location}</p>
              <p>{new Date(booking.createdAt).toLocaleString()}</p>
              <p>
                Seats: <strong>{booking.seats}</strong>
              </p>
              <p>
                Total: <strong>${booking.totalPrice.toFixed(2)}</strong>
              </p>
              <div className={`status-pill ${booking.status}`}>
                {booking.status}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default BookingsPage;
