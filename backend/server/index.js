const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const User = require('../models/User');
const Booking = require('../models/Bookings');

const app = express();
app.use(cors({ origin: 'http://localhost:5173' })); // Allow frontend access
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/eventdb', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// Signup Route
app.post('/api/signup', async (req, res) => {
  const { email, password } = req.body;
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const newUser = new User({ email, password });
    await newUser.save();
    return res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Signup failed' });
  }
});

// Login Route
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'User not found' });
    }

    if (user.password !== password) {
      return res.status(401).json({ message: 'Incorrect password' });
    }

    return res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Login failed' });
  }
});

// Booking Route
app.post('/api/bookings', async (req, res) => {
  const {eventType,eventDate,eventTime,numPeople,location,returnGifts,budget,cake,entertainment,decorations} = req.body;

  try {
    const booking = new Booking({eventType,eventDate,eventTime,numPeople,location,returnGifts,budget,cake,entertainment,decorations
    });

    await booking.save();
    return res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Booking failed' });
  }
});


app.listen(5000, () => {
  console.log('Server running on http://localhost:5000');
});
