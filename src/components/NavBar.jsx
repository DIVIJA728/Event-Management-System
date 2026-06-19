//import { Link } from "react-router-dom";

//const NavbarComponent = () => {
  //return (
//     <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
//       <div className="container">
//         <Link className="navbar-brand" to="/">Event Management System</Link>
       
//         <div className="collapse navbar-collapse" id="navbarNav">
//           <ul className="navbar-nav ms-auto">
//             <li className="nav-item">
//               <Link className="nav-link" to="/">Home</Link>
//             </li>
//             <li className="nav-item">
//               <Link className="nav-link" to="/about">About Us</Link>
//             </li>
//             <li className="nav-item">
//               <Link className="nav-link" to="/events">Events</Link>
//             </li>
//             <li className="nav-item">
//               <Link className="nav-link" to="/contact">Contacts</Link>
//             </li>
//           </ul>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default NavbarComponent;
//Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={styles.navbar}>
      <h2 style={styles.logo}>Event Management System</h2>
      <div style={styles.navLinks}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/login" style={styles.link}>Login</Link>
        <Link to="/about" style={styles.link}>About US</Link>
        <Link to="/events" style={styles.link}>Events</Link>
        <Link to="/gallery" style={styles.link}>Gallery</Link>
        <Link to="/contact" style={styles.link}>Contact</Link>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "25px 25px",
    backgroundColor: "#b862a8",
    color: "white",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)"
  },
  logo: {
    fontfamily: "Georgia, serif",
    fontsize:"60px",
    fontWeight: "bold",
  },
  navLinks: {
    display: "flex",
    gap: "30px",
  },
  link: {
    fontfamily: "Georgia, serif",
    fontsize:"50px",
    color: "white",
    textDecoration: "none",
    fontWeight: "500",
    transition: "0.3s",
  }
};

