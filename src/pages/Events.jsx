//Events.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import background from './image1.jpg';

const events = [
  { id: 1, name: "Birthday Party", date: "2025-04-10", location: "Home Garden", category: "Birthday" },
  { id: 2, name: "Wedding Reception", date: "2025-05-15", location: "Banquet Hall", category: "Wedding" },
  { id: 3, name: "Housewarming", date: "2025-06-01", location: "New Apartment", category: "Housewarming" },
];

export default function Event() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");

  const filteredEvents = events.filter(
    (event) =>
      event.name.toLowerCase().includes(search.toLowerCase()) &&
      (filter ? event.category === filter : true)
  );
  const navigate = useNavigate();
  const bgStyle = {
      backgroundImage: `url(${background})`,
      backgroundSize: 'cover',
      minHeight: '100vh',
      color: '#fff',
      padding: '60px 20px',
      maxWidth: "2000px",
      margin: "auto",
    };

  return (
    <div style={bgStyle}>
      <h1 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "10px" }}>Upcoming Home Events</h1>
      <input
        type="text"
        placeholder="Search events..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: "10px", padding: "8px", width: "100%", border: "1px solid #ccc", borderRadius: "4px" }}
      />
      <select
        onChange={(e) => setFilter(e.target.value)}
        style={{ marginBottom: "10px", padding: "8px", width: "100%", border: "1px solid #ccc", borderRadius: "4px" }}
      >
        <option value="">All Categories</option>
        <option value="Birthday">Birthday</option>
        <option value="Wedding">Wedding</option>
        <option value="Housewarming">Housewarming</option>
      </select>

      <div>
        {filteredEvents.length > 0 ? (
          filteredEvents.map((event) => (
            <div key={event.id} style={{ padding: "10px", border: "1px solid #ccc", borderRadius: "4px", marginBottom: "10px" }}>
              <h2 style={{ fontSize: "18px", fontWeight: "bold" }}>{event.name}</h2>
              <p>📅 {event.date}</p>
              <p>📍 {event.location}</p>
              <button 
                style={{ marginTop: "5px", padding: "8px", backgroundColor: "#007BFF", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}
                onClick={() => navigate("/login")}>
                Book Now
              </button>
            </div>
          ))
        ) : (
          <p style={{ color: "gray" }}>No events found.</p>
        )}
      </div>
    </div>
  );
}
