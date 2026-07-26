import { Link } from "react-router-dom";

function EventCard({ event }) {
  return (
    <article className="card event-card">
      {event.imageUrl ? <img src={event.imageUrl} alt={event.title} /> : null}
      <h2>{event.title}</h2>
      <p>{event.location} · {new Date(event.date).toLocaleDateString()}</p>
      <p>{event.description.slice(0, 120)}{event.description.length > 120 ? "..." : ""}</p>
      <p>
        Price: <strong>${event.price.toFixed(2)}</strong>
      </p>
      <p>
        Seats: <strong>{event.availableSeats}</strong> / {event.capacity}
      </p>
      <Link className="button" to={`/events/${event._id}`}>
        View & Book
      </Link>
    </article>
  );
}

export default EventCard;
