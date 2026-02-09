// src/components/VideoSection.jsx
import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import Modal from "react-modal";

const videos = [
  {
    thumb: "/uploads/img1.png",
    url: "https://www.youtube.com/watch?v=48jBfUaN920",
  },
  {
    thumb: "/uploads/img2.png",
    url: "https://www.youtube.com/watch?v=48jBfUaN920",
  },
  {
    thumb: "/uploads/img3.png",
    url: "https://www.youtube.com/watch?v=48jBfUaN920",
  },
];

Modal.setAppElement("#root");

const VideoSection = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentVideo, setCurrentVideo] = useState(null);

  // 🧩 Convert any YouTube link to proper embed URL
  const getEmbedUrl = (url) => {
    if (url.includes("watch?v=")) {
      const id = url.split("watch?v=")[1].split("&")[0];
      return `https://www.youtube.com/embed/${id}`;
    }
    return url;
  };

  return (
    <>
      {/* Page Title */}
      <section
        className="page-title"
        style={{
          backgroundImage: "url('assets/images/background/11.jpg')",
          height: "300px",
        }}
      >
        <div className="auto-container">
          <div className="d-flex justify-content-between align-items-center flex-wrap">
            <div className="left-box">
              <div className="page-title_big">Videos</div>
              <h2 className="page-title_heading">Videos</h2>
            </div>
            <ul className="bread-crumb clearfix">
              <li>
                <a href="index.html">Home</a>
              </li>
              <li>Videos</li>
            </ul>
          </div>
        </div>
      </section>
      {/* Video Section */}
      <section
        className="video-section"
        style={{
          padding: "80px 0",
          background: "linear-gradient(180deg, #f8f9fb 0%, #ffffff 100%)",
        }}
      >
        <div className="sec-title title-anim centered" style={{ marginBottom: "40px" }}>
          <div
            className="sec-title_title"
            style={{
              fontSize: "18px",
              color: "#a78bfa",
              fontWeight: 600,
              letterSpacing: "1px",
              textTransform: "uppercase",
            }}
          >
            Videos
          </div>
          <h2
            className="sec-title_heading"
            style={{
              fontSize: "40px",
              color: "#222",
              fontWeight: 700,
              marginTop: "10px",
              position: "relative",
            }}
          >
            Experience The Moments
            <div
              style={{
                width: "80px",
                height: "4px",
                background: "#a78bfa",
                margin: "10px auto 0",
                borderRadius: "2px",
              }}
            ></div>
          </h2>
        </div>

        <div className="outer-container" style={{ width: "90%", margin: "0 auto" }}>
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            slidesPerView={3}
            spaceBetween={25}
            loop={true}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            breakpoints={{
              320: { slidesPerView: 1 },
              576: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {videos.map((video, index) => (
              <SwiperSlide key={index}>
                <div
                  style={{
                    position: "relative",
                    overflow: "hidden",
                    borderRadius: "15px",
                    boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
                    cursor: "pointer",
                    transition: "transform 0.4s ease, box-shadow 0.4s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.03)";
                    e.currentTarget.style.boxShadow = "0 15px 25px rgba(0,0,0,0.15)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                    e.currentTarget.style.boxShadow = "0 10px 20px rgba(0,0,0,0.1)";
                  }}
                >
                  <img
                    src={video.thumb}
                    alt={`Video ${index + 1}`}
                    style={{
                      width: "100%",
                      height: "auto",
                      borderRadius: "15px",
                      transition: "transform 0.5s ease",
                    }}
                  />

                  {/* Overlay */}
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background:
                        "linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.8) 100%)",
                      opacity: 0,
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      transition: "opacity 0.4s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.opacity = 1)}
                    onMouseLeave={(e) => (e.currentTarget.style.opacity = 0)}
                  >
                    <button
                      onClick={() => {
                        setCurrentVideo(getEmbedUrl(video.url));
                        setIsOpen(true);
                      }}
                      style={{
                        width: "80px",
                        height: "80px",
                        borderRadius: "50%",
                        background:
                          "linear-gradient(135deg, rgba(255,255,255,0.25), rgba(255,255,255,0.05))",
                        border: "2px solid #fff",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        cursor: "pointer",
                        backdropFilter: "blur(5px)",
                        transition: "all 0.3s ease",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.background =
                          "linear-gradient(135deg, rgba(255,255,255,0.4), rgba(255,255,255,0.15))")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.background =
                          "linear-gradient(135deg, rgba(255,255,255,0.25), rgba(255,255,255,0.05))")
                      }
                    >
                      <span
                        style={{
                          width: 0,
                          height: 0,
                          borderTop: "12px solid transparent",
                          borderBottom: "12px solid transparent",
                          borderLeft: "20px solid #fff",
                          marginLeft: "3px",
                        }}
                      ></span>
                    </button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Video Modal */}
        <Modal
          isOpen={isOpen}
          onRequestClose={() => setIsOpen(false)}
          style={{
            overlay: { background: "rgba(0,0,0,0.85)", zIndex: 9999 },
            content: {
              background: "transparent",
              border: "none",
              inset: "50% auto auto 50%",
              transform: "translate(-50%, -50%)",
              width: "90%",
              height: "auto",
              maxWidth: "800px",
              padding: 0,
            },
          }}
        >
          {currentVideo && (
            <div
              style={{
                position: "relative",
                paddingBottom: "56.25%",
                height: 0,
                overflow: "hidden",
                borderRadius: "10px",
                boxShadow: "0 0 30px rgba(0,0,0,0.5)",
              }}
            >
              <iframe
                src={`${currentVideo}?autoplay=1`}
                title="video"
                frameBorder="0"
                allow="autoplay; encrypted-media"
                allowFullScreen
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                }}
              ></iframe>
            </div>
          )}
          <button
            onClick={() => setIsOpen(false)}
            style={{
              position: "absolute",
              top: "10px",
              right: "20px",
              background: "none",
              border: "none",
              color: "#fff",
              fontSize: "32px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            &times;
          </button>
        </Modal>
      </section>
    </>
  );
};

export default VideoSection;
