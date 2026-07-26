import { useState } from "react";
import api from "../api";

function CreateEventPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [price, setPrice] = useState(0);
  const [capacity, setCapacity] = useState(1);
  const [imageUrl, setImageUrl] = useState("");
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage(null);
    setError(null);

    try {
      const response = await api.post("/events", {
        title,
        description,
        location,
        date,
        price: Number(price),
        capacity: Number(capacity),
        imageUrl,
      });
      setMessage("Event created successfully.");
      setTitle("");
      setDescription("");
      setLocation("");
      setDate("");
      setPrice(0);
      setCapacity(1);
      setImageUrl("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create event");
    }
  };

  return (
    <div className="card">
      <h1 className="section-title">Create a new event</h1>
      {message && <div className="alert">{message}</div>}
      {error && <div className="alert">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Location</label>
          <input value={location} onChange={(e) => setLocation(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Date</label>
          <input type="datetime-local" value={date} onChange={(e) => setDate(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Price</label>
          <input type="number" min="0" value={price} onChange={(e) => setPrice(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Capacity</label>
          <input type="number" min="1" value={capacity} onChange={(e) => setCapacity(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Image URL</label>
          <input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="Optional image URL" />
        </div>
        <button className="button" type="submit">
          Create Event
        </button>
      </form>
    </div>
  );
}

export default CreateEventPage;
