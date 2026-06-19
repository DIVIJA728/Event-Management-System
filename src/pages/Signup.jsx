//Signup.jsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import background from '../pages/signup.jpg'

function Signup() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post('http://localhost:5000/api/signup', { email, password })
      navigate('/booking')
    } catch (err) {
      alert(err.response?.data?.message || 'Signup failed')
    }
  }

  const containerStyle = {
    backgroundImage: `url(${background})`,
    backgroundSize: 'cover',
    display: 'flex',
    maxWidth: "5000px",
    margin: "auto",
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
  }

  const formStyle = {
    background: 'white',
    padding: '2rem 3rem',
    borderRadius: '1rem',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
    width: '100%',
    maxWidth: '400px'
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
    backgroundColor: '#2196F3',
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
        <h2 style={headingStyle}>Create an Account</h2>
        <h3 style={headingStyle}>Sign Up</h3>
        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          required
          style={inputStyle}
        />
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          required
          style={inputStyle}
        />
        <button type="submit" style={buttonStyle}>Sign Up</button>
      </form>
    </div>
  )
}

export default Signup