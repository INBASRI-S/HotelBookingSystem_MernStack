const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  hotelId: { type: Number, required: true },
  hotelName: { type: String, required: true },
  name: { type: String, required: true },
  age: { type: Number, required: true },
  email: { type: String, required: true },
  gender: { type: String, enum: ["male", "female", "other"], required: true },
  checkinDate: { type: Date, required: true },
  checkoutDate: { type: Date, required: true },
  numberOfGuests: { type: Number, required: true },
  mealPlan: { type: String, enum: ["breakfast", "half-board", "full-board", "all-inclusive"], required: true },
  specialRequest: { type: String, default: "" },
  paymentMethod: { type: String, enum: ["credit-card", "debit-card", "paypal", "bank-transfer", "wallet"], required: true },
  bookingDate: { type: Date, default: Date.now },
  status: { type: String, enum: ["pending", "confirmed", "cancelled"], default: "pending" },
});

module.exports = mongoose.model("Booking", bookingSchema);
