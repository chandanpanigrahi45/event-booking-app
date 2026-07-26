import { useEffect, useState } from "react";
import api from "../api";
import EventCard from "../components/EventCard";

function HomePage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadEvents = async () => {
      try {
        const response = await api.get("/events");
        setEvents(response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load events");
      } finally {
        setLoading(false);
      }
    };
    loadEvents();
  }, []);

  return (
    <div>
      <header className="card">
        <h1 className="section-title">Find Your Next Event</h1>
        <p className="small-note">Browse events, book seats, and manage your reservations from one place.</p>
      </header>

      {loading && <div className="card center">Loading events…</div>}
      {error && <div className="card alert">{error}</div>}
      {!loading && !events.length ? (
        <div className="card center">No events are available right now. Check back later.</div>
      ) : (
        <div className="grid grid-3">
          {events.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}

export default HomePage;
