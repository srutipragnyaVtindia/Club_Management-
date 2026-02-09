import React from "react";
import { Link } from "react-router-dom";

const Innerbanner = ({ bigTitle, smallTitle, breadcrumb }) => {
  return (
    <section
      className="page-title"
      style={{ backgroundImage: "url(assets/images/background/11.jpg)" }}
    >
      <div className="auto-container">
        <div className="d-flex justify-content-between align-items-center flex-wrap">
          <div className="left-box">
            <div className="page-title_big">{bigTitle}</div>
            <h2 className="page-title_heading">{smallTitle}</h2>
          </div>

          <ul className="bread-crumb clearfix">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>{breadcrumb}</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Innerbanner;
