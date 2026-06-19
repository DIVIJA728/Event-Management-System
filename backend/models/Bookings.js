const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  eventType: String,
  eventDate: String,
  eventTime: String,
  numPeople: Number,
  location: String,
  returnGifts: String,
  budget: Number,
  cake: String,
  entertainment: String,
  decorations: String
});

module.exports = mongoose.model('Bookings', bookingSchema);
