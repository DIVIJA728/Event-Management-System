//About.jsx
import React ,{useRef}from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaUsers, FaPaintBrush, FaClock } from 'react-icons/fa';
import background from './eventsbackground.png'
const About = () => {
  const videoRef = useRef(null);
  
  const playVideo = () => {
    videoRef.current.play();
  };
  
  const pauseVideo = () => {
    videoRef.current.pause();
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
      {/* Animated Heading */}
      <motion.h1
        className="text-4xl font-extrabold text-center text-blue-700 mb-6"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        About Home Event Management
      </motion.h1>

      {/* Description */}
      <motion.p
        className="text-lg text-gray-700 text-center max-w-3xl mx-auto mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        We bring joy, creativity, and celebration right to your doorstep! Our mission is to deliver memorable
        events without leaving the comfort of your home.
      </motion.p>
      <video ref={videoRef} width="600" controls>
        <source src="Video1.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div>
      <button style={{ marginTop: "5px", padding: "8px", backgroundColor: "#b862a8", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }} onClick={playVideo}>Play</button>
      <button style={{ marginTop: "5px", padding: "8px", backgroundColor: "#b862a8", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }} onClick={pauseVideo}>Pause</button>
      </div>
      <div className="mt-10">
        <h3 className="text-2xl font-semibold text-blue-600 mb-4">
          🎯 Our Services
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Service 1 */}
          <div className="p-4 bg-bgStyle rounded-lg shadow-md">
            <h4 className="text-lg font-bold text-blue-500">🎉 Entertainment</h4>
            <p className="text-gray-600">
              We provide live music, DJs, games, and performers to keep your guests entertained.
            </p>
          </div>

          {/* Service 2 */}
          <div className="p-4 bg-bgStyle rounded-lg shadow-md">
            <h4 className="text-lg font-bold text-blue-500">🎂 Cake Arrangement</h4>
            <p className="text-gray-600">
              Delicious, custom-designed cakes to match your event theme.
            </p>
          </div>

          {/* Service 3 */}
          <div className="p-4 bg-bgStyle rounded-lg shadow-md">
            <h4 className="text-lg font-bold text-blue-500">🎈 Balloon Decoration</h4>
            <p className="text-gray-600">
              Stunning balloon decor to create the perfect atmosphere.
            </p>
          </div>

          {/* Service 4 */}
          <div className="p-4 bg-bgStyle rounded-lg shadow-md">
            <h4 className="text-lg font-bold text-blue-500">📸 Photo & Video Shoot</h4>
            <p className="text-gray-600">
              Professional photography and videography to capture your memories.
            </p>
          </div>

          {/* Service 5 */}
          <div className="p-4 bg-bgStyle rounded-lg shadow-md">
            <h4 className="text-lg font-bold text-blue-500">🎁 Goody Bags & Gifts</h4>
            <p className="text-gray-600">
              Thoughtful gifts and goody bags for your guests to remember the event.
            </p>
          </div>

          {/* Service 6 */}
          <div className="p-4 bg-bgStyle rounded-lg shadow-md">
            <h4 className="text-lg font-bold text-blue-500">🍽️ Food Supply</h4>
            <p className="text-gray-600">
              A wide variety of cuisines to satisfy every palate.
            </p>
          </div>
        </div>
      </div>

      {/* Call-to-Action */}
      <div className="text-center">
        <motion.h2
          className="text-2xl font-bold mb-4 text-blue-700"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
        >
          Let's Celebrate Together!
        </motion.h2>
        <a
          href="/contact"
          className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition duration-300"
        >
          Contact Us
        </a>
      </div>
    </div>
  );
};

export default About;
