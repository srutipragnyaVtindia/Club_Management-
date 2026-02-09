import React from "react";

const AboutPage = () => {
  return (
    <>
      {/* Page Title */}
      <section
        className="page-title"
        style={{ backgroundImage: "url('assets/images/background/11.jpg')",height: "300px"}}
      >
        <div className="auto-container">
          <div className="d-flex justify-content-between align-items-center flex-wrap">
            <div className="left-box">
              <div className="page-title_big">About us</div>
              <h2 className="page-title_heading">About us</h2>
            </div>
            <ul className="bread-crumb clearfix">
              <li>
                <a href="index.html">Home</a>
              </li>
              <li>About Us</li>
            </ul>
          </div>
        </div>
      </section>
      {/* End Page Title */}

      {/* About One / Style Two */}
      <section className="about-one style-two">
        <div
          className="about-one_pattern-one"
          data-parallax='{"y" : 80}'
          style={{ backgroundImage: "url('assets/images/background/pattern-1.png')" }}
        />

        <div
          className="about-one_pattern-two"
          data-parallax='{"y" : 120}'
          style={{ backgroundImage: "url('assets/images/background/pattern-3.png')" }}
        />

        <div
          className="about-one_pattern-three"
          style={{ backgroundImage: "url('assets/images/background/pattern-2.png')" }}
        />

        <div className="auto-container">
          <div className="row clearfix">
            {/* Image Column */}
            <div className="about-one_image-column col-lg-6 col-md-12 col-sm-12">
              <div className="about-one_image-inner">
                <div
                  className="about-one_pattern-four"
                  style={{ backgroundImage: "url('assets/images/background/about-pattern.png')" }}
                />
                <div className="about-one_image wow rollIn">
                  <img src="assets/images/resource/about.jpg" alt="" />
                </div>
                <a
                  href="https://www.youtube.com/watch?v=48jBfUaN920"
                  className="lightbox-video slider-one_play"
                >
                  <span className="fa fa-play">
                    <i className="ripple" />
                  </span>
                </a>
              </div>
            </div>

            {/* Content Column */}
            <div className="about-one_content-column col-lg-6 col-md-12 col-sm-12">
  <div className="about-one_content-inner">
    <div className="sec-title title-anim">
      <div className="sec-title_title">About Union Club</div>
      <h2 className="sec-title_heading">
        Experience Elegance, Comfort & Connection at Union Club
      </h2>
    </div>

    <div className="about-one_bold-text">
      A destination where sophistication meets leisure — designed for those who appreciate luxury, culture, and community.
    </div>

    <div className="about-one_text">
      Union Club offers an exclusive environment for members and guests to relax, socialize, and celebrate life. 
      From fine dining and curated events to premium facilities and warm hospitality, we ensure every moment is unforgettable.
    </div>

    <div className="row clearfix">
      {/* About One Block */}
      <div className="about-one_block col-lg-6 col-md-6 col-sm-12">
        <div className="about-one_block-inner">
          <span className="about-one_block-icon flaticon-map" />
          <strong>Where</strong>
          {/* Union Club, Downtown Bhubaneswar */}
        </div>
      </div>

      {/* About One Block */}
      <div className="about-one_block col-lg-6 col-md-6 col-sm-12">
        <div className="about-one_block-inner">
          <span className="about-one_block-icon flaticon-calendar-2" />
          <strong>When</strong>
          {/* Open Daily – 8:00 AM to 11:00 PM */}
        </div>
      </div>
    </div>

    <div className="about-one_button">
      <a href="membership.html" className="theme-btn btn-style-one">
        <span className="btn-wrap">
          <span className="text-one">Join Now</span>
          <span className="text-two">Join Now</span>
        </span>
      </a>
    </div>
  </div>
</div>

          </div>
        </div>
      </section>
      {/* End About One */}

      {/* Feature One */}
      <section className="feature-one">
        <div
          className="feature-one_pattern"
          style={{ backgroundImage: "url('assets/images/background/pattern-7.png')" }}
        />
        <div
          className="feature-one_pattern-two"
          style={{ backgroundImage: "url('assets/images/background/pattern-8.png')" }}
        />
        <div
          className="feature-one_pattern-three"
          data-parallax='{"y" : 80}'
          style={{ backgroundImage: "url('assets/images/background/pattern-9.png')" }}
        />

        <div className="auto-container">
          <div className="sec-title title-anim">
            <div className="sec-title_title">Our Features</div>
            <h2 className="sec-title_heading">Features For Client</h2>
          </div>

          <div className="row clearfix">
            {/* Feature Block One */}
            <div className="feature-block_one col-lg-3 col-md-6 col-sm-12">
              <div
                className="feature-block_one-inner wow fadeInUp"
                data-wow-delay="0ms"
                data-wow-duration="1500ms"
              >
                <div className="feature-block_one-icon flaticon-policy" />
                <h4 className="feature-block_one-title">
                  <a href="event-detail.html">Best Certified Speaker</a>
                </h4>
                <a className="feature-block_one-more" href="event-detail.html">
                  Read More
                </a>
              </div>
            </div>

            {/* Feature Block One */}
            <div className="feature-block_one col-lg-3 col-md-6 col-sm-12">
              <div
                className="feature-block_one-inner wow fadeInUp"
                data-wow-delay="150ms"
                data-wow-duration="1500ms"
              >
                <div className="feature-block_one-icon flaticon-digital-learning" />
                <h4 className="feature-block_one-title">
                  <a href="event-detail.html">Brand Digital <br /> Ideas</a>
                </h4>
                <a className="feature-block_one-more" href="event-detail.html">
                  Read More
                </a>
              </div>
            </div>

            {/* Feature Block One */}
            <div className="feature-block_one col-lg-3 col-md-6 col-sm-12">
              <div
                className="feature-block_one-inner wow fadeInUp"
                data-wow-delay="300ms"
                data-wow-duration="1500ms"
              >
                <div className="feature-block_one-icon flaticon-conversation-1" />
                <h4 className="feature-block_one-title">
                  <a href="event-detail.html">Communicate People</a>
                </h4>
                <a className="feature-block_one-more" href="event-detail.html">
                  Read More
                </a>
              </div>
            </div>

            {/* Feature Block One */}
            <div className="feature-block_one col-lg-3 col-md-6 col-sm-12">
              <div
                className="feature-block_one-inner wow fadeInUp"
                data-wow-delay="450ms"
                data-wow-duration="1500ms"
              >
                <div className="feature-block_one-icon flaticon-inspiration" />
                <h4 className="feature-block_one-title">
                  <a href="event-detail.html">Well Inspiring Keynotes</a>
                </h4>
                <a className="feature-block_one-more" href="event-detail.html">
                  Read More
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>
      {/* End Feature One */}

      {/* Services One */}
      <section className="services-one">
        <div
          className="services-one_pattern-one"
          style={{ backgroundImage: "url('assets/images/background/pattern-6.png')" }}
        />
        <div
          className="services-one_pattern-two"
          data-parallax='{"y" : 100}'
          style={{ backgroundImage: "url('assets/images/background/pattern-10.png')" }}
        />

        <div className="auto-container">
          <div className="sec-title centered title-anim">
            <div className="sec-title_title">Join The Event</div>
            <h2 className="sec-title_heading">Why Attend Conference</h2>
          </div>

          <div className="row clearfix">

            {/* Service Block One */}
            <div className="service-block_one col-lg-4 col-md-6 col-sm-12">
              <div
                className="service-block_one-inner wow fadeInLeft"
                data-wow-delay="0ms"
                data-wow-duration="1500ms"
              >
                <div className="service-block_one-icon flaticon-connection" />
                <h4 className="service-block_one-heading">
                  <a href="speaker-detail.html">Networking</a>
                </h4>
                <div className="service-block_one-text">
                  Quisque placerat vitae lacus ut scelerisque. Fusce luctus odio ac nibh luctus, in porttitor.
                </div>
                <a href="speaker-detail.html" className="service-block_one-arrow flaticon-next-2" />
              </div>
            </div>

            {/* Service Block One */}
            <div className="service-block_one col-lg-4 col-md-6 col-sm-12">
              <div
                className="service-block_one-inner wow fadeInRight"
                data-wow-delay="0ms"
                data-wow-duration="1500ms"
              >
                <div className="service-block_one-icon flaticon-book" />
                <h4 className="service-block_one-heading">
                  <a href="speaker-detail.html">Learning</a>
                </h4>
                <div className="service-block_one-text">
                  Quisque placerat vitae lacus ut scelerisque. Fusce luctus odio ac nibh luctus, in porttitor.
                </div>
                <a href="speaker-detail.html" className="service-block_one-arrow flaticon-next-2" />
              </div>
            </div>

            {/* Service Block One */}
            <div className="service-block_one col-lg-4 col-md-6 col-sm-12">
              <div
                className="service-block_one-inner wow fadeInUp"
                data-wow-delay="0ms"
                data-wow-duration="1500ms"
              >
                <div className="service-block_one-icon flaticon-idea" />
                <h4 className="service-block_one-heading">
                  <a href="speaker-detail.html">Spark New ideas</a>
                </h4>
                <div className="service-block_one-text">
                  Quisque placerat vitae lacus ut scelerisque. Fusce luctus odio ac nibh luctus, in porttitor.
                </div>
                <a href="speaker-detail.html" className="service-block_one-arrow flaticon-next-2" />
              </div>
            </div>

          </div>
        </div>
      </section>
      {/* End Services One */}
    </>
  );
};

export default AboutPage;
