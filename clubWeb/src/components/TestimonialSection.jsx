import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";

const TestimonialSection = () => {
  const testimonials = [
    {
      text: "Petierunt uti sibi concilium totius Galliae in diem certam indicere. Dolor sit amet eiusmod consectetur elit sed tempor incd idunt labore et dolore magna aliqua.",
      author: "NAME",
      role: "Development Expert",
      img: "/uploads/nopic.jpg",
    },
    {
      text: "Petierunt uti sibi concilium totius Galliae in diem certam indicere. Dolor sit amet eiusmod consectetur elit sed tempor incd idunt labore et dolore magna aliqua.",
      author: "NAME",
      role: "Marketing Expert",
      img: "/uploads/nopic.jpg",
    },
    {
      text: "Petierunt uti sibi concilium totius Galliae in diem certam indicere. Dolor sit amet eiusmod consectetur elit sed tempor incd idunt labore et dolore magna aliqua.",
      author: "NAME",
      role: "Development Expert",
      img: "/uploads/nopic.jpg",
    },
    {
      text: "Petierunt uti sibi concilium totius Galliae in diem certam indicere. Dolor sit amet eiusmod consectetur elit sed tempor incd idunt labore et dolore magna aliqua.",
      author: "NAME",
      role: "Marketing Expert",
      img: "/uploads/nopic.jpg",
    },
  ];

  return (
    <section className="testimonial-one position-relative">
      {/* Background Pattern */}
      <div
        className="testimonial-one_pattern"
        style={{
          backgroundImage: "url(assets/images/background/8.jpg)",
        }}
      ></div>

      <div className="auto-container">
        {/* Section Title */}
        <div className="sec-title text-center mb-5">
          <div className="sec-title_title">What They Say</div>
          <h2 className="sec-title_heading">
            Why Our Customer <br /> Conat Place
          </h2>
        </div>

        {/* Swiper Carousel */}
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          slidesPerView={2}
          loop={true}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 2 },
          }}
          className="testimonial-swiper"
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="testimonial-block_one">
                <div className="testimonial-block_one-inner">
                  {/* Content */}
                  <div className="testimonial-block_one-content">
                    <div className="testimonial-block_one-text">{item.text}</div>

                    <div className="testimonial-block_one-rating">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="fa fa-star"></span>
                      ))}
                    </div>

                    <div className="testimonial-block_one-quote flaticon-quote"></div>
                  </div>

                  {/* Author Info */}
                  <div className="testimonial-block_one-lower">
                    <div className="testimonial-block_one-author">
                      <img src={item.img} alt={item.author} />
                    </div>
                    <strong>{item.author}</strong>
                    <div>{item.role}</div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default TestimonialSection;
