//Contact.jsx
import React, { useState } from "react";
import background from './image2.jpg'
export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };
  const bgStyle = {
      backgroundImage: `url(${background})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      minHeight: '100vh',
      color: '#fff',
      padding: '60px 20px',
    };

  return (
    <div style={bgStyle}>
      <div >
      <h1 style={{ fontSize: "24px", fontWeight: "bold",textAlign: 'center', marginBottom: "10px" ,color:"black"}}>Contact Us</h1>
      {submitted ? (
        <p style={{ color: "red" }}>Thank you for reaching out! We'll get back to you soon.</p>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: "flex",textAlign: 'center', flexDirection: "column" }}>
          <div className="mb-2">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
            style={{ marginBottom: "10px", padding: "8px", border: "1px solid", borderRadius: "4px" ,width:"500px" }}
          />
          </div>
          <div className="mb-2">
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
            style={{ marginBottom: "10px", padding: "8px", border: "1px solid #ccc", borderRadius: "4px",width:"500px" }}
          />
          </div>
          <div className="mb-2">
          <textarea
            name="message"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            required
            style={{ marginBottom: "10px", padding: "8px", border: "1px solid #ccc", borderRadius: "4px", height: "100px" ,width:"500px" }}
          ></textarea>
          </div>
          <button
            type="submit"
            style={{ padding: "10px", margin: '20px auto', backgroundColor: "#b862a8", color: "white", border: "none", borderRadius: "3px", cursor: "pointer",width:"500px"  }}
          >
            Send Message
          </button>
        </form>
      )}
      </div>
       <div>
         <h2 style={headingStyle}>Get in Touch !</h2>
        <div style={cardStyle}>
        <h3>Erode Event Management</h3>
        <p>No. 128, 6th Street,</p>
        <p>Kambar Nagar,</p>
        <p>Periyar Nagar (Post), Erode - 600082</p>

        <h4 style={{ marginTop: '20px' }}>📞 Contact Numbers:</h4>
        <p>+91 89254 44055</p>
        <p>+91 95977 55363</p>

        <h4 style={{ marginTop: '20px' }}>📧 Email:</h4>
        <p>info@erodeeventmanagementservice.com</p>
      </div>
    </div>

      
    </div>
  );
}


const headingStyle = {
  textAlign: 'center',
  fontSize: '28px',
  color: '#333',
  marginBottom: '30px'
};

const cardStyle = {
  maxWidth: '600px',
  margin: '0 auto',
  backgroundColor: '#fff',
  padding: '30px',
  borderRadius: '12px',
  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  fontSize: '16px',
  lineHeight: '1.6',
  color: '#444'
};

