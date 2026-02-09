import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { FaPlus } from "react-icons/fa"; // ✅ Added icon
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";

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

const GallerySection = () => {
  const [photoIndex, setPhotoIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="gallery-two" style={{ padding: "10px 0" }}>
      <div className="sec-title title-anim centered">
        <div className="sec-title_title">Gallery</div>
        <h2 className="sec-title_heading">Capture Moments</h2>
      </div>

      <div className="outer-container">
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
          className="gallery-swiper"
        >
          {images.map((src, index) => (
            <SwiperSlide key={index}>
              <div
                className="gallery-one_block"
                style={{
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: "10px",
                }}
              >
                <div className="gallery-one_block-inner">
                  <div
                    className="gallery-one_block-image lightbox-image"
                    style={{ position: "relative", cursor: "pointer" }}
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
                        borderRadius: "10px",
                        transition: "transform 0.4s ease",
                      }}
                    />

                    {/* Overlay with Plus Icon */}
                    <div
                      className="gallery-one_block-overlay"
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: "rgba(0, 0, 0, 0.6)",
                        opacity: 0,
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        transition: "opacity 0.4s ease",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.opacity = 1)}
                      onMouseLeave={(e) => (e.currentTarget.style.opacity = 0)}
                    >
                      <FaPlus
                        style={{
                          fontSize: "36px",
                          color: "#fff",
                          transition: "transform 0.3s ease",
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* ✅ Custom Lightbox */}
      {isOpen && (
        <div
          className="custom-lightbox"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.9)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
          onClick={() => setIsOpen(false)}
        >
          <img
            src={images[photoIndex]}
            alt="Enlarged"
            style={{
              maxWidth: "90%",
              maxHeight: "90%",
              borderRadius: "10px",
            }}
          />
        </div>
      )}
    </section>
  );
};

export default GallerySection;
