import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <section className="business-one">
      <div className="auto-container">
        <div className="row clearfix">
          {/* Content Column */}
          <div className="business-one_content-column col-lg-6 col-md-12 col-sm-12">
            <div className="business-one_content-inner">
              <div className="sec-title title-anim">
                <div className="sec-title_title">Welcome to Union Club</div>
                <h2 className="sec-title_heading">
                  Experience the Most Exclusive Social Club in Town
                </h2>
              </div>
              <div className="business-one_bold-text">
                Where connections, celebrations, and experiences come together under one roof.
              </div>
              <div className="business-one_text">
                The Union Club is a prestigious gathering place designed for those who value community, culture, and class. Enjoy elegant events, engaging activities, and a welcoming environment that celebrates both tradition and modern living. Join us and be part of the Union Club family.
              </div>

              <div className="business-one_feature">
                <div className="business-one_feature-icon flaticon-tourist"></div>
                <strong>Exclusive Events</strong>
                From grand galas to private dinners, every Union Club event is crafted for unforgettable experiences.
              </div>

              <div className="business-one_feature">
                <div className="business-one_feature-icon flaticon-leader"></div>
                <strong>Community & Culture</strong>
                Participate in enriching activities, networking sessions, and social evenings with fellow members.
              </div>

              <div className="business-one_button">
                <Link to="/register" className="theme-btn btn-style-one">
                  <span className="btn-wrap">
                    <span className="text-one">Join Union Club</span>
                    <span className="text-two">Join Union Club</span>
                  </span>
                </Link>
              </div>
            </div>
          </div>

          {/* Image Column */}
          <div className="business-one_image-column col-lg-6 col-md-12 col-sm-12">
            <div className="business-one_image-inner">
              <div
                className="business-one_pattern-one"
                style={{ backgroundImage: "url(assets/images/background/pattern-21.png)" }}
              ></div>

              <div className="business-one_experiance">
                <div className="business-one_counter">
                  <span className="odometer" data-count="25">25</span>+
                </div>
                <i>Years of Excellence & Community</i>
                <strong>Union Club</strong>
              </div>

              <div className="business-one_image">
                <img src="assets/images/resource/business-1.jpg" alt="Union Club" />
              </div>

              <div className="business-one_image-two" data-parallax='{"y" : 80}'>
                <img src="assets/images/resource/business-2.jpg" alt="Union Club Gathering" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
