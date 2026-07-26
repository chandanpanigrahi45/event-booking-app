const Event = require("../models/Event");

exports.getAllEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ date: 1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }
    res.json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createEvent = async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Only admin users can create events" });
  }
  try {
    const { title, description, location, date, price, capacity, imageUrl } = req.body;
    if (!title || !description || !location || !date || price == null || capacity == null) {
      return res.status(400).json({ message: "All event fields are required" });
    }

    const event = new Event({
      title,
      description,
      location,
      date,
      price,
      capacity,
      availableSeats: capacity,
      imageUrl,
    });

    await event.save();
    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateEvent = async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Only admin users can update events" });
  }
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    const { title, description, location, date, price, capacity, imageUrl } = req.body;
    if (title != null) event.title = title;
    if (description != null) event.description = description;
    if (location != null) event.location = location;
    if (date != null) event.date = date;
    if (price != null) event.price = price;
    if (capacity != null) {
      const seatDifference = capacity - event.capacity;
      event.capacity = capacity;
      event.availableSeats = Math.max(0, event.availableSeats + seatDifference);
    }
    if (imageUrl != null) event.imageUrl = imageUrl;

    await event.save();
    res.json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteEvent = async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Only admin users can delete events" });
  }
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }
    await event.remove();
    res.json({ message: "Event deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
