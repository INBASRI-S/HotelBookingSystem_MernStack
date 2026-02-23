const express = require("express");
const { createBooking, getUserBookings, getAllBookings, updateBookingStatus, cancelBooking } = require("../controllers/bookingController");
const router = express.Router();

router.post("/bookings", createBooking);
router.get("/bookings/user", getUserBookings);
router.get("/bookings", getAllBookings);
router.put("/bookings/:bookingId", updateBookingStatus);
router.delete("/bookings/:bookingId", cancelBooking);
module.exports = router;