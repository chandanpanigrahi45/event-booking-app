import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api";
import { AuthContext } from "../App";

function EventDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext) || {};
  const [event, setEvent] = useState(null);
  const [seats, setSeats] = useState(1);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadEvent = async () => {
      try {
        const response = await api.get(`/events/${id}`);
        setEvent(response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load event");
      } finally {
        setLoading(false);
      }
    };
    loadEvent();
  }, [id]);

  const handleBooking = async (e) => {
    e.preventDefault();
    setError(null);
    setMessage(null);

    if (!user) {
      navigate("/login");
      return;
    }

    try {
      const response = await api.post("/bookings", {
        eventId: id,
        seats: Number(seats),
      });
      setMessage(response.data.message);
      setEvent((prev) => ({ ...prev, availableSeats: prev.availableSeats - Number(seats) }));
    } catch (err) {
      setError(err.response?.data?.message || "Booking failed");
    }
  };

  if (loading) {
    return <div className="card center">Loading event details…</div>;
  }

  if (error) {
    return <div className="card alert">{error}</div>;
  }

  if (!event) {
    return <div className="card center">Event not found.</div>;
  }

  return (
    <div className="grid" style={{ gap: "24px" }}>
      <section className="card">
        <h1 className="section-title">{event.title}</h1>
        <p>{event.location}</p>
        <p>{new Date(event.date).toLocaleString()}</p>
        <p>{event.description}</p>
        <p>
          Price: <strong>${event.price.toFixed(2)}</strong>
        </p>
        <p>
          Seats left: <strong>{event.availableSeats}</strong>
        </p>
      </section>
      <section className="card">
        <h2>Book this event</h2>
        {message && <div className="alert">{message}</div>}
        {error && <div className="alert">{error}</div>}
        <form onSubmit={handleBooking}>
          <div className="form-group">
            <label>Seats</label>
            <input
              type="number"
              min="1"
              max={event.availableSeats}
              value={seats}
              onChange={(e) => setSeats(e.target.value)}
            />
          </div>
          <button className="button" type="submit" disabled={event.availableSeats === 0}>
            {event.availableSeats === 0 ? "Sold out" : "Reserve seats"}
          </button>
        </form>
      </section>
    </div>
  );
}

export default EventDetailsPage;
