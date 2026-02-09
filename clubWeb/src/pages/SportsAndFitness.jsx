// src/pages/SportsAndFitness.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { FaDumbbell, FaHeartbeat, FaUsers, FaMedal, FaPhone } from "react-icons/fa";

// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";
// import Lightbox from "react-image-lightbox";
// import "react-image-lightbox/style.css";

const SportsAndFitness = () => {
  const [photoIndex, setPhotoIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const facilities = [
    {
      name: "Modern Gym",
      icon: <FaDumbbell size={45} color="#4e9eff" />,
      desc: "Fully equipped with latest cardio & strength machines.",
    },
    {
      name: "Swimming Pool",
      icon: <FaHeartbeat size={45} color="#00e5ff" />,
      desc: "Olympic-size pool with temperature control and aqua fitness.",
    },
    {
      name: "Yoga & Aerobics Studio",
      icon: <FaUsers size={45} color="#5af78d" />,
      desc: "Peaceful ambience for yoga, pilates, and aerobics sessions.",
    },
    {
      name: "Indoor Sports",
      icon: <FaMedal size={45} color="#f5d547" />,
      desc: "Badminton, Table Tennis, Squash & more indoor facilities.",
    },
    {
      name: "Outdoor Courts",
      icon: <FaMedal size={45} color="#ff9f40" />,
      desc: "Tennis, Basketball, and Cricket turf for members.",
    },
    {
      name: "Personal Training",
      icon: <FaHeartbeat size={45} color="#ff5cad" />,
      desc: "Certified trainers to help you meet your fitness goals.",
    },
  ];

  const images = [
    "/uploads/img1.png",
    "/uploads/img2.png",
    "/uploads/img3.png",
    "/uploads/img4.png",
    "/uploads/img1.png",
    "/uploads/img2.png",
    "/uploads/img3.png",
    "/uploads/img4.png",
  ];

  const hoverEffect = { scale: 1.05 };

  return (
    <div
      style={{
        fontFamily: "Poppins, sans-serif",
        background: "linear-gradient(to bottom, #0f172a, #000)",
        color: "white",
        minHeight: "100vh",
      }}
    >
      {/* Page Title */}
      <section
        className="page-title"
        style={{ backgroundImage: "url('assets/images/background/11.jpg')",height: "300px" }}
      >
        <div className="auto-container">
          <div className="d-flex justify-content-between align-items-center flex-wrap">
            <div className="left-box">
              <div className="page-title_big">sports</div>
              <h2 className="page-title_heading">sports & fitness</h2>
            </div>
            <ul className="bread-crumb clearfix">
              <li>
                <a href="index.html">Home</a>
              </li>
              <li>sports & fitness</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section style={{ padding: "80px 20px", background: "#fff" }}>
        <h2
          style={{
            textAlign: "center",
            color: "#1e3a8a",
            fontSize: "36px",
            fontWeight: "700",
            marginBottom: "50px",
            letterSpacing: "0.5px",
          }}
        >
          Our Fitness Center
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "30px",
            maxWidth: "1100px",
            margin: "0 auto",
          }}
        >
          {facilities.map((f, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              style={{
                background: "#f9fafb",
                borderRadius: "16px",
                padding: "30px 20px",
                textAlign: "center",
                boxShadow: "0 8px 16px rgba(0, 0, 0, 0.1)",
                border: "1px solid #e5e7eb",
                transition: "all 0.3s ease",
              }}
            >
              <div style={{ marginBottom: "15px" }}>{f.icon}</div>
              <h3
                style={{
                  color: "#111827",
                  fontSize: "20px",
                  fontWeight: "600",
                  marginBottom: "10px",
                }}
              >
                {f.name}
              </h3>
              <p
                style={{
                  color: "#4b5563",
                  fontSize: "15px",
                  lineHeight: "1.6",
                }}
              >
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Gallery Section */}
      <section style={{ padding: "80px 0", background: "#f9fafb" }}>
        <h2
          style={{
            textAlign: "center",
            color: "#1e3a8a",
            fontSize: "36px",
            fontWeight: "700",
            marginBottom: "50px",
            letterSpacing: "0.5px",
          }}
        >
         Fitness Gallery
        </h2>

        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 20px" }}>
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            slidesPerView={4}
            spaceBetween={20}
            loop={true}
            autoplay={{ delay: 2500, disableOnInteraction: false }}
            breakpoints={{
              320: { slidesPerView: 1 },
              576: { slidesPerView: 2 },
              768: { slidesPerView: 3 },
              1024: { slidesPerView: 4 },
            }}
            style={{ paddingBottom: "30px" }}
          >
            {images.map((src, index) => (
              <SwiperSlide key={index}>
                <div
                  style={{
                    position: "relative",
                    overflow: "hidden",
                    borderRadius: "10px",
                    boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
                    cursor: "pointer",
                  }}
                  onClick={() => {
                    setPhotoIndex(index);
                    setIsOpen(true);
                  }}
                >
                  <img
                    src={src}
                    alt={`Gallery ${index + 1}`}
                    style={{
                      width: "100%",
                      height: "250px",
                      objectFit: "cover",
                      transition: "transform 0.4s ease",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.transform = "scale(1.05)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.transform = "scale(1)")
                    }
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Optional Lightbox Preview */}
        {/* 
        {isOpen && (
          <Lightbox
            mainSrc={images[photoIndex]}
            nextSrc={images[(photoIndex + 1) % images.length]}
            prevSrc={images[(photoIndex + images.length - 1) % images.length]}
            onCloseRequest={() => setIsOpen(false)}
            onMovePrevRequest={() =>
              setPhotoIndex((photoIndex + images.length - 1) % images.length)
            }
            onMoveNextRequest={() =>
              setPhotoIndex((photoIndex + 1) % images.length)
            }
          />
        )} 
        */}
      </section>
    </div>
  );
};

export default SportsAndFitness;
