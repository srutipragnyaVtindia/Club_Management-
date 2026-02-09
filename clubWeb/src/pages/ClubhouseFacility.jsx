// src/components/ClubhouseFacility.jsx
import React from "react";
import { motion } from "framer-motion";

const facilities = [
  {
    title: "Executive Lounge",
    desc: "Relax in a plush lounge featuring ambient lighting, cozy seating, and modern décor designed for peaceful conversations and leisure.",
    img: "/uploads/banner.jpg",
  },
  {
    title: "Infinity Indoor Pool",
    desc: "Dive into tranquility in our temperature-controlled infinity pool offering mesmerizing panoramic views and a serene atmosphere.",
    img: "/uploads/img1.png",
  },
  {
    title: "Gourmet Café",
    desc: "Indulge in freshly brewed coffee, premium snacks, and soft music in our elegantly designed café setting.",
    img: "/uploads/img3.png",
  },
  {
    title: "Entertainment & Music Room",
    desc: "Enjoy curated live performances, karaoke nights, or unwind with music in our acoustically designed entertainment space.",
    img: "/uploads/banner.jpg",
  },
];

const fadeIn = (direction = "left") => ({
  hidden: { opacity: 0, x: direction === "left" ? -60 : 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
});

const ClubhouseFacility = () => {
  return (
    <>
    {/* Page Title */}
      <section
        className="page-title"
        style={{ backgroundImage: "url('assets/images/background/11.jpg')" ,height: "300px"}}
      >
        <div className="auto-container">
          <div className="d-flex justify-content-between align-items-center flex-wrap">
            <div className="left-box">
              <div className="page-title_big">Clubhouse</div>
              <h2 className="page-title_heading">Clubhouse Facility</h2>
            </div>
            <ul className="bread-crumb clearfix">
              <li>
                <a href="index.html">Home</a>
              </li>
              <li>Clubhouse Facility</li>
            </ul>
          </div>
        </div>
      </section>
    <section style={{ backgroundColor: "#fafafa", padding: "80px 0" }}>
      <div className="auto-container" style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <h2
            style={{
              fontSize: "42px",
              fontWeight: "800",
              color: "#222",
              marginBottom: "10px",
            }}
          >
            Clubhouse Facilities
          </h2>
          <p
            style={{
              color: "#666",
              fontSize: "18px",
              maxWidth: "700px",
              margin: "0 auto",
              lineHeight: "1.6",
            }}
          >
            Discover thoughtfully designed spaces that blend modern comfort with a relaxing ambiance for your stay.
          </p>
        </div>

        {/* Facilities */}
        <div style={{ display: "flex", flexDirection: "column", gap: "80px" }}>
          {facilities.map((facility, index) => (
            <motion.div
              key={index}
              className="facility-item"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeIn(index % 2 === 0 ? "left" : "right")}
              style={{
                display: "flex",
                flexDirection: index % 2 === 0 ? "row" : "row-reverse",
                alignItems: "center",
                gap: "40px",
                flexWrap: "wrap",
              }}
            >
              {/* Image */}
              <div
                style={{
                  flex: "1 1 45%",
                  borderRadius: "20px",
                  overflow: "hidden",
                  boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
                }}
              >
                <img
                  src={facility.img}
                  alt={facility.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    maxHeight: "380px",
                    objectFit: "cover",
                    transition: "transform 0.5s ease",
                  }}
                  className="hover:scale-105"
                />
              </div>

              {/* Text */}
              <div style={{ flex: "1 1 45%", color: "#333" }}>
                <h3
                  style={{
                    fontSize: "28px",
                    fontWeight: "700",
                    marginBottom: "15px",
                    position: "relative",
                  }}
                >
                  {facility.title}
                  <span
                    style={{
                      display: "block",
                      width: "60px",
                      height: "4px",
                      background: "linear-gradient(90deg, #7F00FF, #E100FF)",
                      borderRadius: "3px",
                      marginTop: "10px",
                    }}
                  ></span>
                </h3>
                <p style={{ fontSize: "17px", color: "#555", lineHeight: "1.7" }}>
                  {facility.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
    </>
  );
};

export default ClubhouseFacility;
