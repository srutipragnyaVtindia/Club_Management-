import React from "react";

const FacilityPage = () => {
  // Manually define facilities (title, description, and image)
  const facilities = [
    {
      title: "Luxury Rooms",
      desc: "Spacious and elegantly designed rooms with modern amenities to ensure comfort and relaxation.",
      img: "/uploads/img1.png",
    },
    {
      title: "Fitness Center",
      desc: "Take a refreshing dip in our crystal-clear pool with a serene view and relaxing ambiance.",
      img: "/uploads/img2.png",
    },
    {
      title: "Fine Dining",
      desc: "Enjoy gourmet dishes prepared by top chefs with a mix of local and international flavors.",
      img: "/uploads/img3.png",
    },
    {
      title: "Spa & Wellness",
      desc: "Rejuvenate your body and mind with our professional spa treatments and wellness therapies.",
      img: "/uploads/img1.png",
    },
    {
      title: "Conference Hall",
      desc: "Host meetings and events in our fully equipped conference facilities with seamless service.",
      img: "/uploads/img4.png",
    },
    {
      title: "Fitness Center",
      desc: "Stay fit during your stay with our state-of-the-art gym equipment and personal trainers.",
      img: "/uploads/img2.png",
    },
  ];

  return (
    <>
      {/* Page Title */}
      <section
        className="page-title"
        style={{ backgroundImage: "url(assets/images/background/11.jpg)" }}
      >
        <div className="auto-container">
          <div className="d-flex justify-content-between align-items-center flex-wrap">
            <div className="left-box">
              <div className="page-title_big">Facilities</div>
              <h2 className="page-title_heading">Our Facilities</h2>
            </div>
            <ul className="bread-crumb clearfix">
              <li>
                <a href="/">Home</a>
              </li>
              <li>Facilities</li>
            </ul>
          </div>
        </div>
      </section>
      {/* End Page Title */}

      {/* Facilities Section */}
      <section className="gallery-three">
        <div className="auto-container">
          <div className="row clearfix">
            {facilities.map((item, index) => (
              <div
                key={index}
                className="gallery-one_block col-lg-4 col-md-6 col-sm-12"
              >
                <div className="gallery-one_block-inner">
                  <div className="gallery-one_block-image">
                    <img
                      src={item.img}
                      alt={item.title}
                      style={{
                        width: "100%",
                        borderRadius: "10px",
                        transition: "transform 0.3s ease",
                      }}
                      onMouseOver={(e) =>
                        (e.currentTarget.style.transform = "scale(1.03)")
                      }
                      onMouseOut={(e) =>
                        (e.currentTarget.style.transform = "scale(1)")
                      }
                    />
                    <div className="gallery-one_block-overlay">
                      <div className="content text-center text-white p-3">
                        <h4 className="text-white">{item.title}</h4>
                        <p>{item.desc}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
            {/* Union Club Exclusive Section */}
      <section
        className="union-exclusive-section py-5"
        style={{
          background: "linear-gradient(180deg, #ffffff, #f4f6f8)",
        }}
      >
        <div className="auto-container">
          <div className="sec-title centered mb-5">
            <div className="title" style={{ color: "#b68b2b" }}>
              The Union Club Advantage
            </div>
            <h2 style={{ fontWeight: "700", color: "#222" }}>
              Experience More Than Luxury
            </h2>
            <p style={{ color: "#555" }}>
              Our exclusive Union Club facilities redefine sophistication and
              comfort for those who seek the extraordinary.
            </p>
          </div>

          {[
            {
              title: "Members Lounge",
              desc: "A sophisticated space designed for our members to unwind, network, and socialize in style. Enjoy handcrafted drinks and an atmosphere that radiates exclusivity.",
              img: "/uploads/img1.png",
            },
            {
              title: "Fitness & Wellness center",
              desc: "Float above the skyline with breathtaking city views and personalized poolside service — a perfect blend of relaxation and luxury.",
              img: "/uploads/img2.png",
            },
            {
              title: "Art & Culture Gallery",
              desc: "Immerse yourself in curated exhibitions featuring local and international artists — a space where art meets serenity.",
              img: "/uploads/img3.png",
            },
            {
              title: "Gourmet Club Restaurant",
              desc: "An elegant dining experience with a private chef menu, seasonal ingredients, and wine pairings that elevate every meal.",
              img: "/uploads/img4.png",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="row align-items-center mb-5"
              style={{
                flexDirection: index % 2 === 0 ? "row" : "row-reverse",
              }}
            >
              <div className="col-lg-6 col-md-12 mb-4 mb-lg-0">
                <div
                  className="image-box"
                  style={{
                    overflow: "hidden",
                    borderRadius: "15px",
                    boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
                  }}
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    style={{
                      width: "100%",
                      height: "360px",
                      objectFit: "cover",
                      transition: "transform 0.4s ease",
                    }}
                    onMouseOver={(e) =>
                      (e.currentTarget.style.transform = "scale(1.05)")
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.transform = "scale(1)")
                    }
                  />
                </div>
              </div>

              <div className="col-lg-6 col-md-12">
                <div
                  className="content-box px-3"
                  style={{
                    padding: "10px 20px",
                  }}
                >
                  <h3
                    style={{
                      color: "#1c1c1c",
                      fontWeight: "600",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      color: "#555",
                      fontSize: "16px",
                      lineHeight: "1.6",
                      marginTop: "10px",
                    }}
                  >
                    {item.desc}
                  </p>
                  {/* <a
                    href="#"
                    style={{
                      display: "inline-block",
                      marginTop: "15px",
                      padding: "10px 25px",
                      background: "#b68b2b",
                      color: "#fff",
                      borderRadius: "8px",
                      textDecoration: "none",
                      transition: "background 0.3s ease",
                    }}
                    onMouseOver={(e) =>
                      (e.currentTarget.style.background = "#9c751c")
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.background = "#b68b2b")
                    }
                  >
                    Learn More
                  </a> */}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* End Facilities Section */}
    </>
  );
};

export default FacilityPage;
