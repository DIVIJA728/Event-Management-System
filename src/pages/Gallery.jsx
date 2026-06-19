//Gallery.jsx
import Marquee from "react-fast-marquee";

const images = [
  "/image1.jpeg",
  "/image2.jpeg",
  "/image3.jpeg",
  "/image4.jpeg",
  "/image5.jpeg",
  "/image6.webp",
  "/image7.webp",
];
const images1 = [
    "/img1.jpg",
    "/img2.webp",
    "/img3.jpeg",
    "/img4.jpg",
    "/img5.jpg",
    "/img6.webp",
  ];
  const images2 = [
    "/himg1.jpg",
    "/himg2.jpeg",
    "/himg3.jpg",
    "/himg4.avif",
    "/himg5.jpg",
    "/himg6.jpg",
  ];
  const galleryStyle = {
    padding: '2rem',
    textAlign: 'center',
    backgroundColor: '#f9f9f9',
  };
  const headingStyle = {
    fontSize: '2rem',
    marginBottom: '1rem',
    color: 'purple',
  };
  const containerStyle = {
    maxWidth: '1500px',
    margin: '0 auto',
    padding: '1rem',
    backgroundColor: '#fff',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  }
  
export default function ImageMarquee() {
  return (
    <div style={galleryStyle}>
        <div style={containerStyle}>
        <h2 style={headingStyle}>Marriage Events</h2>
    <Marquee speed={50} gradient={false}>
      {images.map((src, i) => (
        <img
          key={i}
          src={src}
          alt={`img-${i}`}
          style={{ height: "300px", marginRight: "30px" }}
        />
      ))}
    </Marquee>
    </div>
    <div style={containerStyle}>
    <h2 style={headingStyle}>Birthday Events</h2>
    <Marquee speed={50} gradient={false}>
      {images1.map((src, i) => (
        <img
          key={i}
          src={src}
          alt={`img-${i}`}
          style={{ height: "300px", marginRight: "30px" }}
        />
      ))}
    </Marquee>
    </div>
    <div style={containerStyle}>
    <h2 style={headingStyle}>Housewarming Events</h2>
    <Marquee speed={50} gradient={false}>
      {images2.map((src, i) => (
        <img
          key={i}
          src={src}
          alt={`img-${i}`}
          style={{ height: "300px", marginRight: "30px" }}
        />
      ))}
    </Marquee>
    </div>
    </div>
  );
}