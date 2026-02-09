import React from "react";

const teamMembers = [
  {
    name: " NAME",
    role: "Creative Director",
    image: "/uploads/nopic.jpg",
    socials: {
      facebook: "https://facebook.com/",
      twitter: "https://twitter.com/",
      instagram: "https://instagram.com/",
      youtube: "https://youtube.com/",
    },
  },
  {
    name: "NAME",
    role: "Art Director & CEO",
    image: "/uploads/nopic.jpg",
    socials: {
      facebook: "https://facebook.com/",
      twitter: "https://twitter.com/",
      instagram: "https://instagram.com/",
      youtube: "https://youtube.com/",
    },
  },
  {
    name: "NAME",
    role: "UI/UX Designer",
    image: "/uploads/nopic.jpg",
    socials: {
      facebook: "https://facebook.com/",
      twitter: "https://twitter.com/",
      instagram: "https://instagram.com/",
      youtube: "https://youtube.com/",
    },
  },
  {
    name: "NAME",
    role: "PHP Developer",
    image: "/uploads/nopic.jpg",
    socials: {
      facebook: "https://facebook.com/",
      twitter: "https://twitter.com/",
      instagram: "https://instagram.com/",
      youtube: "https://youtube.com/",
    },
  },
  {
    name: "NAME",
    role: "UX/UI Designer",
    image: "/uploads/nopic.jpg",
    socials: {
      facebook: "https://facebook.com/",
      twitter: "https://twitter.com/",
      instagram: "https://instagram.com/",
      youtube: "https://youtube.com/",
    },
  },
  {
    name: "NAME",
    role: "Developer",
    image: "/uploads/nopic.jpg",
    socials: {
      facebook: "https://facebook.com/",
      twitter: "https://twitter.com/",
      instagram: "https://instagram.com/",
      youtube: "https://youtube.com/",
    },
  },
  {
    name: "NAME",
    role: "CEO DinTalk",
    image: "/uploads/nopic.jpg",
    socials: {
      facebook: "https://facebook.com/",
      twitter: "https://twitter.com/",
      instagram: "https://instagram.com/",
      youtube: "https://youtube.com/",
    },
  },
  {
    name: "NAME",
    role: "UI/UX Designer",
    image: "/uploads/nopic.jpg",
    socials: {
      facebook: "https://facebook.com/",
      twitter: "https://twitter.com/",
      instagram: "https://instagram.com/",
      youtube: "https://youtube.com/",
    },
  },
];

const TeamPage = () => {
  return (
    <>
      {/* Page Title */}
      <section
        className="page-title"
        style={{ backgroundImage: "url(assets/images/background/11.jpg)", height: "300px" }}
      >
        <div className="auto-container">
          <div className="d-flex justify-content-between align-items-center flex-wrap">
            <div className="left-box">
              <div className="page-title_big">Our Team</div>
              <h2 className="page-title_heading">Meet Our Team</h2>
            </div>
            <ul className="bread-crumb clearfix">
              <li>
                <a href="index.html">Home</a>
              </li>
              <li>Our Team</li>
            </ul>
          </div>
        </div>
      </section>
      {/* End Page Title */}
      <section className="event-team-section">
        {/* Icon One */}
        <div
          className="circle-layer"
          style={{ backgroundImage: "url(assets/images/icons/icon-circle-1.png)" }}
        ></div>

        <div className="auto-container">
          {/* Section Title */}
          <div className="sec-title centered">
            <div className="sec-title_title">Team Members</div>

          </div>

          <div className="row clearfix">
            {teamMembers.map((member, index) => (
              <div key={index} className="event-team-member col-lg-3 col-md-6 col-sm-12">
                <div className="inner-box">
                  {/* Image Box */}
                  <div className="image-box">
                    <figure className="image">
                      <img src={member.image} alt={member.name} />
                    </figure>

                    {/* Overlay Box */}
                    <div className="overlay-box">
                      <div className="inner">
                        <ul className="social-icons">
                          <li>
                            <a href={member.socials.facebook} className="facebook fa-brands fa-facebook-f"></a>
                          </li>
                          <li>
                            <a href={member.socials.twitter} className="twitter fa-brands fa-twitter"></a>
                          </li>
                          <li>
                            <a href={member.socials.instagram} className="youtube fa-brands fa-instagram"></a>
                          </li>
                          <li>
                            <a href={member.socials.youtube} className="youtube fa-brands fa-youtube"></a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Lower Content */}
                  <div className="lower-content">
                    <h3>
                      <a href="team.html">{member.name}</a>
                    </h3>
                    <div className="designation">{member.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default TeamPage;
