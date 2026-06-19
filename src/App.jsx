import { Routes, Route } from "react-router-dom";
import Navigation from "./components/NavBar";
import Home from "./components/Home";
import Login from "./pages/login";
import Contact from "./pages/Contact";
import Events from "./pages/Events";
import AboutUs from "./pages/AboutUs";
import ImageMarquee from "./pages/Gallery";
import Signup from "./pages/Signup";
import Booking from "./pages/Booking";
const App = () => {
  return (
    <>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup/>}/>
        <Route path="/booking" element={<Booking />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/events" element={<Events />} />
        <Route path="/gallery" element={<ImageMarquee/>}/>
        <Route path="/contact" element={<Contact />} />
      </Routes>

   
    </>
  );
};

export default App;
