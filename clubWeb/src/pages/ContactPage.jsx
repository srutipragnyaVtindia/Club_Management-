import React from "react";
import { Link } from "react-router-dom";

const ContactPage = () => {
  return (
    <>
      {/* Page Title */}
      <section
        className="page-title"
        style={{ backgroundImage: "url(/uploads/contact.jpg)" ,height: "300px",width:"100%",backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",}}
      >
        <div className="auto-container">
          <div className="d-flex justify-content-between align-items-center flex-wrap">
            <div className="left-box">
              <div className="page-title_big">Contact Us</div>
              <h2 className="page-title_heading">Contact Us</h2>
            </div>
            <ul className="bread-crumb clearfix">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>Contact Us</li>
            </ul>
          </div>
        </div>
      </section>
      {/* End Page Title */}

      {/* Location One */}
      <section
        className="location-one"
        id="contact"
        style={{ backgroundImage: "url(assets/images/background/5.jpg)" }}
      >
        <div className="auto-container">
          <div className="row clearfix">
            {/* Map Column */}
            <div className="location-one_map-column col-lg-8 col-md-12 col-sm-12">
              <div className="sec-title title-anim">
                <div className="sec-title_title">Get in Touch</div>
                <h2 className="sec-title_heading">
                  If Contact With Us Send Detail
                </h2>
              </div>

              {/* Contact Form */}
              <div className="contact-form">
                <form
                  method="post"
                  action="https://html.themerange.net/conat/conat/sendemail.php"
                  id="contact-form"
                >
                  <div className="row clearfix">
                    <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                      <input
                        type="text"
                        name="username"
                        placeholder="Your Name"
                        required
                      />
                    </div>

                    <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                      <input
                        type="text"
                        name="email"
                        placeholder="Email Address"
                        required
                      />
                    </div>

                    <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                      <input
                        type="text"
                        name="phone"
                        placeholder="Phone Number"
                        required
                      />
                    </div>

                    <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                      <input
                        type="text"
                        name="subject"
                        placeholder="Subject"
                        required
                      />
                    </div>

                    <div className="col-lg-12 col-md-12 col-sm-12 form-group">
                      <textarea
                        name="message"
                        placeholder="Your Message"
                      ></textarea>
                    </div>

                    <div className="col-lg-12 col-md-12 col-sm-12 form-group">
                      {/* Button Box */}
                      <div className="button-box">
                        <button type="submit" className="btn-style-one theme-btn">
                          <div className="btn-wrap">
                            <span className="text-one">submit now</span>
                            <span className="text-two">submit now</span>
                          </div>
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
              {/* End Contact Form */}
            </div>

            {/* Info Column */}
            <div className="location-one_info-column col-lg-4 col-md-12 col-sm-12">
              <div className="sec-title title-anim">
                <div className="sec-title_title">Contact </div>
                <h2 className="sec-title_heading">Information</h2>
              </div>

              <div className="location-info_block">
                <div className="location-info_block-inner">
                  <div className="location-info_block-content">
                    <div className="location-info_block-icon flaticon-map"></div>
                    <strong>ADDRESS</strong>
                    {/* 203 Madison Ave, NY, USA */}
                  </div>
                </div>
              </div>

              <div className="location-info_block">
                <div className="location-info_block-inner">
                  <div className="location-info_block-content">
                    <div className="location-info_block-icon flaticon-clock"></div>
                    <strong>timing</strong>
                    On Friday 9am - 6pm
                  </div>
                </div>
              </div>

              <div className="location-info_block">
                <div className="location-info_block-inner">
                  <div className="location-info_block-content">
                    <div className="location-info_block-icon flaticon-email-1"></div>
                    <strong>MAIL TO US</strong>
                    envato@gmail.com
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* End Location One */}

      {/* Map One */}
      <section className="map-one">
        <div className="auto-container">
          <div className="sec-title title-anim centered">
            <div className="sec-title_title">View on Map</div>
            <h2 className="sec-title_heading">Direction For Union Club</h2>
          </div>

          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3737.680283059331!2d85.86340067441908!3d20.478320706458096!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a191274d2a53ac7%3A0x14408ecbc71c0f92!2sUnion%20Club!5e0!3m2!1sen!2sin!4v1760427532756!5m2!1sen!2sin"
            allowFullScreen
            title="Google Map"
          ></iframe>
        </div>
      </section>
      {/* End Map One */}
    </>
  );
};

export default ContactPage;
