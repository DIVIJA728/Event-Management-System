//Login.jsx
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import background from '../pages/login.jpg'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.post('http://localhost:5000/api/login', { email, password })
      if (res.data.success) {
        navigate('/booking')
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Invalid credentials')
    }
  }

  const containerStyle = {
    backgroundImage: `url(${background})`,
    backgroundSize: 'cover',
    minHeight: '100vh',
    //color: '#fff',
    padding: '60px 20px',
    maxWidth: "5000px",
    margin: "auto",
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    //height: '100vh',
    //background: 'linear-gradient(135deg, #f0f8ff, #c2e9fb)'
  }

  const formStyle = {
    background: 'white',
    padding: '2rem 3rem',
    borderRadius: '1rem',
    boxShadow: '0 0 15px rgba(0, 0, 0, 0.1)',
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
    backgroundColor: '#4CAF50',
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

  const paragraphStyle = {
    textAlign: 'center',
    marginTop: '1rem'
  }

  return (
    <div style={containerStyle}>
      <form onSubmit={handleSubmit} style={formStyle}>
        <h2 style={headingStyle}>Login</h2>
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
        <button type="submit" style={buttonStyle}>Login</button>
        <p style={paragraphStyle}>
          Don't have an account? <Link to="/signup">Create an account</Link>
        </p>
      </form>
    </div>
  )
}

export default Login