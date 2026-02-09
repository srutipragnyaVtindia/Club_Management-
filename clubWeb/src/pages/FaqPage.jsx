import React, { useState } from "react";

const FaqPage = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqs = [
    "What About My Learning Lab Workshop Options?",
    "What questions should be ask in an conference?",
    "How Do I Rollover My Conference Registration?",
    "How Do i Cancel My Hotel Reservation?",
    "When is The Next APQC Conference?",
    "How Do You Prepare For a Conference?",
    "What is Conferenziaworld?",
  ];

  const answer =
    "Learning Lab registrations will also be rolled over to 2024 conference. The learning lab workshop schedule will be revised for 2024, and we will announce the new schedule when it is available.";

  return (
    <>
      {/* Page Title */}
      <section
        className="page-title"
        style={{ backgroundImage: "url('assets/images/background/11.jpg')",height: "300px" }}
      >
        <div className="auto-container">
          <div className="d-flex justify-content-between align-items-center flex-wrap">
            <div className="left-box">
              <div className="page-title_big">Faq's</div>
              <h2 className="page-title_heading">Faq's</h2>
            </div>
            <ul className="bread-crumb clearfix">
              <li>
                <a href="index.html">Home</a>
              </li>
              <li>Faq's</li>
            </ul>
          </div>
        </div>
      </section>
      {/* End Page Title */}

      {/* Faq Two */}
      <section className="faq-two">
        <div className="auto-container">
          <div className="row clearfix">
            {/* Left Column: FAQ Accordion */}
            <div className="col-lg-6 col-md-12 col-sm-12">
              <ul className="accordion-box style-two">
                {faqs.map((question, index) => (
                  <li
                    key={index}
                    className={`accordion block ${
                      activeIndex === index ? "active-block" : ""
                    }`}
                  >
                    <div
                      className={`acc-btn ${activeIndex === index ? "active" : ""}`}
                      onClick={() => toggleAccordion(index)}
                    >
                      <div className="icon-outer">
                        <span className="icon fa-solid fa-angle-down fa-fw" />
                      </div>
                      {question}
                    </div>
                    <div
                      className={`acc-content ${
                        activeIndex === index ? "current" : ""
                      }`}
                    >
                      <div className="content">
                        <p>{answer}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column: Contact Form */}
            <div className="col-lg-6 col-md-12 col-sm-12">
              <div
                className="faq-two_form-box"
                style={{ backgroundImage: "url('assets/images/background/faq.jpg')" }}
              >
                <h3 className="faq-two_form-title">Quick Contact</h3>

                <div className="faq-form">
                  <form method="post" action="#">
                    <div className="form-group">
                      <input type="text" name="username" placeholder="Name" required />
                    </div>

                    <div className="form-group">
                      <input type="text" name="email" placeholder="Email" required />
                    </div>

                    <div className="form-group">
                      <input type="text" name="phone" placeholder="Phone Number" required />
                    </div>

                    <div className="form-group">
                      <textarea name="message" placeholder="Enter your Message*" />
                    </div>

                    <div className="form-group">
                      <div className="button-box">
                        <button type="submit" className="theme-btn submit-btn">
                          Submit Now
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* End Faq Two */}
    </>
  );
};

export default FaqPage;
