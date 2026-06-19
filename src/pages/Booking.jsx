//Booking.jsx
import { useState } from 'react'
import axios from 'axios'
import background from '../pages/booking.avif'

function Booking() {
  const [eventType, setEventType] = useState('')
  const [eventDate, setEventDate] = useState('')
  const [eventTime, setEventTime] = useState('')
  const [numPeople, setNumPeople] = useState('')
  const [location, setLocation] = useState('')
  const [returnGifts, setReturnGifts] = useState('')
  const [budget, setBudget] = useState('')
  const [cake, setCake] = useState('')
  const [entertainment, setEntertainment] = useState('')
  const [decorations, setDecorations] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post('http://localhost:5000/api/bookings', {
        eventType,
        eventDate,
        eventTime,
        location,
        numPeople,
        returnGifts,
        budget,
        cake,
        entertainment,
        decorations
      })      
      alert('Event booked successfully!')
      setEventType('')
      setEventDate('')
      setEventTime('')
      setNumPeople('')
      setLocation('')
      setReturnGifts('')
      setBudget('')
      setCake('')
      setEntertainment('')
      setDecorations('')
    } catch (err) {
      alert('Failed to book event')
    }
  }

  const containerStyle = {
    backgroundImage: `url(${background})`,
    backgroundSize: 'cover',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '160vh',
  }

  const formStyle = {
    background: 'white',
    padding: '2rem 3rem',
    width: '100%',
    maxWidth: '500px',
    maxHeight: '150vh'
  }

  const inputStyle = {
    width: '100%',
    padding: '0.8rem',
    margin: '0.5rem 0',
    border: '1px solid #ccc',
    borderRadius: '0.5rem'
  }

  const buttonStyle = {
    width: '100%',
    padding: '0.9rem',
    backgroundColor: '#ff7043',
    color: 'white',
    fontWeight: 'bold',
    border: 'none',
    borderRadius: '0.5rem',
    cursor: 'pointer',
    marginTop: '1rem'
  }

  const headingStyle = {
    textAlign: 'center',
    marginBottom: '1.5rem',
    color: '#333'
  }

  return (
    <div style={containerStyle}>
      <form onSubmit={handleSubmit} style={formStyle}>
        <h1 style={headingStyle}>Event Booking Form</h1>

        <label>
          Event Type:
          <select value={eventType} onChange={(e) => setEventType(e.target.value)} required style={inputStyle}>
            <option value="">Select</option>
            <option value="Birthday">Birthday Party</option>
            <option value="Wedding">Wedding Ceremony</option>
            <option value="Housewarming">Housewarming</option>
          </select>
        </label>

        <label>
          Event Date:
          <input type="date" value={eventDate} onChange={(e) => setEventDate(e.target.value)} required style={inputStyle} />
        </label>

        <label>
          Event Time:
          <input type="time" value={eventTime} onChange={(e) => setEventTime(e.target.value)} required style={inputStyle} />
        </label>

        <label>
          Number of People:
          <input type="number" min="1" value={numPeople} onChange={(e) => setNumPeople(e.target.value)} required style={inputStyle} />
        </label>

        <label>
          Location:
          <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} required style={inputStyle} />
        </label>

        <label>
          Return Gifts:
          <input type="text" value={returnGifts} onChange={(e) => setReturnGifts(e.target.value)} required style={inputStyle} />
        </label>

        <label>
          Budget for Function (₹):
          <input type="number" min="0" value={budget} onChange={(e) => setBudget(e.target.value)} required style={inputStyle} />
        </label>

        <label>
          Cake Preference:
          <input type="text" value={cake} onChange={(e) => setCake(e.target.value)} required style={inputStyle} />
        </label>

        <label>
          Entertainment Requirements:
          <input type="text" value={entertainment} onChange={(e) => setEntertainment(e.target.value)} required style={inputStyle} />
        </label>

        <label>
          Decorations Theme:
          <input type="text" value={decorations} onChange={(e) => setDecorations(e.target.value)} required style={inputStyle} />
        </label>

        <button type="submit" style={buttonStyle}>Book Event</button>
      </form>
    </div>
  )
}

export default Booking
