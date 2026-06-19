import logo from './eveimg.jpg';
import background from '../pages/home.png'
const bgStyle = {
  backgroundImage: `url(${background})`,
  backgroundSize: 'cover',
  minHeight: '100vh',
  color: '#fff',
  padding: '60px 20px',
  maxWidth: "2000px",
  margin: "auto",
};
const Home = () => (
  
  <div style={bgStyle} className="container mt-4 p-4 border rounded shadow-lg bg-light">
    <header style={styles.header}>
        <h1 style={styles.title}>Welcome to Event Management System</h1>
        <p style={styles.subtitle}>
          Plan, organize, and manage your home events effortlessly!
        </p>
      </header>
    <p className="text-muted text-center">
      Every event comes once in our life, so they give us very precious memories to cherish for a lifetime. 
      Let us make them extraordinary with Erode Event Management—your one-stop solution for managing all your events seamlessly.
    </p>

    <div className="text-center mb-4">
      <img src={logo} alt="Logo" className="img-fluid rounded shadow"/>
    </div>
      <section style={styles.section}>
        <h2>Key Features</h2>
        <ul style={styles.list}>
          <li>📅 View and explore upcoming home events</li>
          <li>📍 Book events quickly and easily</li>
          <li>🎨 Customize event details</li>
          <li>🔔 Get event reminders and notifications</li>
          <li>💬 Contact event organizers for inquiries</li>
        </ul>
      </section>
      <section style={styles.section}>
        <h2>How It Works</h2>
        <ol style={styles.list}>
          <li>🔍 Search for an event that matches your needs</li>
          <li>📝 Fill out the booking form with event details</li>
          <li>💳 Confirm your booking with secure payment</li>
          <li>🎉 Enjoy your event with everything taken care of!</li>
        </ol>
      </section>

  </div>
);
export default Home;
const styles = {
  container: {
    textAlign: "center",
    padding: "50px",
    maxWidth: "800px",
    margin: "auto",
  },
  header: {
    textAlign: "center",
    backgroundColor: "purple",
    color: "white",
    padding: "20px",
    borderRadius: "8px",
    marginBottom: "20px",
  },
  title: {
    fontSize: "32px",
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: "18px",
    fontStyle: "italic",
  },
  section: {
    fontfamily:"Serif,Garamond",
    marginBottom: "30px",
    color: "black",
  },
  list: {
    textAlign: "left",
    margin: "auto",
    maxWidth: "600px",
    lineHeight: "1.8",
  },
  testimonials: {
    backgroundColor: "#f8f9fa",
    padding: "20px",
    borderRadius: "8px",
    marginBottom: "30px",
  },
  testimonialBox: {
    backgroundColor: "white",
    padding: "15px",
    borderRadius: "5px",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
    marginBottom: "15px",
  },
};
