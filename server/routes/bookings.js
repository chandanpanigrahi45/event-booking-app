const express = require("express");
const {
  createBooking,
  getMyBookings,
  getAllBookings,
  cancelBooking,
} = require("../controller/bookingController");
const authMiddleware = require("../middleware/authMiddleware");
const router = express.Router();

router.post("/", authMiddleware, createBooking);
router.get("/", authMiddleware, getMyBookings);
router.get("/all", authMiddleware, getAllBookings);
router.put("/:id/cancel", authMiddleware, cancelBooking);

module.exports = router;
