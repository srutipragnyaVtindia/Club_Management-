import React from "react";
import { Link } from "react-router-dom";

// Swiper imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

// Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  {
    // title: "UNION CLUB , CUTTACK",
    heading: "Welcome <br />to Union Club",
    image: "/uploads/banner.jpg",
    pattern: "assets/images/main-slider/pattern-1.png",
  },
  {
    // title: "UNION CLUB , CUTTACK",
    heading: "Welcome <br />to Union Club",
    image: "/uploads/banner.jpg",
    pattern: "assets/images/main-slider/pattern-1.png",
  },
  {
    // title: "UNION CLUB , CUTTACK",
    heading: "Welcome <br />to Union Club",
    image: "/uploads/banner.jpg",
    pattern: "assets/images/main-slider/pattern-1.png",
  },
];

const Banner = () => {
  return (
    <>
    <section className="slider-one" >
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        // navigation
        // pagination={{ clickable: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop={true}
        className="main-slider-carousel"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="slider-one_slide" style={{height:"110vh"}} >
              {/* style={{height:"110vh"}} */}
              <div
                className="slider-one_image-layer"
                style={{ backgroundImage: `url(${slide.image})`, height: "110vh" }}
                //  height: "110vh"
              ></div>
              <div
                className="slider-one_pattern"
                style={{ backgroundImage: `url(${slide.pattern})` }}
              ></div>

              <div className="auto-container">
                <div className="slider-one_content">
                  <div className="slider-one_content-inner">
                    <div
                      className="slider-one_title"
                      dangerouslySetInnerHTML={{ __html: slide.title }}
                    />
                    <h1
                      className="slider-one_heading"
                      dangerouslySetInnerHTML={{ __html: slide.heading }}
                    />
                    <div className="slider-one_buttons">
                      <Link to="/register" className="theme-btn btn-style-one">
                        <span className="btn-wrap">
                          <span className="text-one">Registration now</span>
                          <span className="text-two">Registration now</span>
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

        
      
    </section>

    <div
        className="wave-container"
        style={{
          width: "100%",
          overflow: "hidden",
          lineHeight: 0,
          marginTop: "-5px", // makes wave touch the banner bottom
        }}
      >
        <svg
          className="waves"
          xmlns="http://www.w3.org/2000/svg"
          xmlnsXlink="http://www.w3.org/1999/xlink"
          viewBox="0 24 150 28"
          preserveAspectRatio="none"
          shapeRendering="auto"
          style={{ display: "block", width: "100%", height: "100px" }}
        >
          <defs>
            <path
              id="gentle-wave"
              d="M-160 44c30 0 58-18 88-18s58 18 88 18 
              58-18 88-18 58 18 88 18v44h-352z"
            />
          </defs>
          <g className="parallax">
            <use
              xlinkHref="#gentle-wave"
              x="48"
              y="0"
              fill="rgba(255,255,255,0.7)"
            />
            <use
              xlinkHref="#gentle-wave"
              x="48"
              y="3"
              fill="rgba(255,255,255,0.5)"
            />
            <use
              xlinkHref="#gentle-wave"
              x="48"
              y="5"
              fill="rgba(255,255,255,0.3)"
            />
            <use xlinkHref="#gentle-wave" x="48" y="7" fill="#fff" />
          </g>
        </svg>
      </div>
    </>
  );
};

export default Banner;
