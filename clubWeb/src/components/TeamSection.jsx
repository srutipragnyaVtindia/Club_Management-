import React from "react";
import { FaFacebookF, FaYoutube, FaTwitter, FaShareAlt } from "react-icons/fa";
// import "./TeamSection.css";

const speakers = [
  { id: 1, name: "NAME", title: "S&P Analyzer", image: "/uploads/nopic.jpg", delay: "0ms" },
  { id: 2, name: "NAME", title: " Manager", image: "/uploads/nopic.jpg", delay: "150ms" },
  { id: 3, name: "NAME", title: "Co-Founder", image: "/uploads/nopic.jpg", delay: "300ms" },
  { id: 4, name: "NAME", title: " CEO", image: "/uploads/nopic.jpg", delay: "450ms" },
];

const TeamSection = () => {
  return (
    <section className="speakers-one" id="speakers" style={{ paddingBottom: " 0" }}>
      <div
        className="speakers-one_pattern"
        style={{ backgroundImage: "url(assets/images/background/pattern-4.png)" }}
      ></div>
      <div
        className="speakers-one_pattern-two"
        style={{ backgroundImage: "url(assets/images/background/pattern-6.png)" }}
      ></div>

      <div className="auto-container">
        <div className="sec-title title-anim centered">
          <div className="sec-title_title">Our Teams</div>
          <h2 className="sec-title_heading">Team Members</h2>
        </div>

        <div className="row clearfix">
          {speakers.map((speaker) => (
            <div
              key={speaker.id}
              className="speaker-block_one col-lg-3 col-md-6 col-sm-12"
            >
              <div
                className="speaker-block_one-inner wow fadeInLeft"
                data-wow-delay={speaker.delay}
                data-wow-duration="1500ms"
              >
                <div className="speaker-block_one-image">
                  <img src={speaker.image} alt={speaker.name} />
                  <div
                    className="speaker-block_one-pattern"
                    style={{
                      backgroundImage:
                        "url(assets/images/background/pattern-5.png)",
                    }}
                  ></div>

                  <div className="speaker-block_one-social">
                    <span className="speaker-block_one-share">
                      <FaShareAlt />
                    </span>
                    <div className="speaker-block_one-social-list">
                      <a href="https://facebook.com/" className="facebook" target="_blank" rel="noopener noreferrer">
                        <FaFacebookF />
                      </a>
                      <a href="https://youtube.com/" className="youtube" target="_blank" rel="noopener noreferrer">
                        <FaYoutube />
                      </a>
                      <a href="https://twitter.com/" className="twitter" target="_blank" rel="noopener noreferrer">
                        <FaTwitter />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="speaker-block_one-content">
                  <h4 className="speaker-one_title">
                    <a href="#">{speaker.name}</a>
                  </h4>
                  <div className="speaker-one_detail">{speaker.title}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
