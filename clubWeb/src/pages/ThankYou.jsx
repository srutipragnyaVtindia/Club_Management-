// clubWeb/src/pages/ThankYou.jsx
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Innerbanner from "../components/Innerbanner";

const ThankYou = () => {
  const navigate = useNavigate();
  const [member, setMember] = useState(null);

  useEffect(() => {
    const memberInfo = JSON.parse(localStorage.getItem("memberInfo"));
    if (!memberInfo) {
      navigate("/login");
    } else {
      setMember(memberInfo);
    }
  }, [navigate]);



  const handleLogout = () => {
  localStorage.removeItem("memberInfo");
  window.dispatchEvent(new Event("storageUpdate")); // 🔥 instantly refresh header
  navigate("/login");
};


  return (
    <>
      <Innerbanner bigTitle="Login Successful" smallTitle="Success" breadcrumb="Success" />
      <section
        className="location-one py-5"
        style={{ backgroundColor: "#fff" }}
      >
        <div className="auto-container text-center">
          <div className="shadow-lg p-5 rounded" style={{ background: "#fff" }}>
            <h3 className="fw-bold mb-3">Thank you for logging in!</h3>
            {member && (
              <p className="text-muted fs-5">
                Welcome, <strong>{member.name}</strong>!
              </p>
            )}

            <div className="d-flex justify-content-center gap-3 mt-4">
              <button
                className="btn btn-danger px-4"
                onClick={handleLogout}
              >
                Logout
              </button>
              <Link to="/member/profile" className="btn btn-info px-4 text-white">
                Profile
              </Link>
              <button
                className="btn btn-secondary px-4"
                onClick={() => navigate(-1)}
              >
                Back
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ThankYou;
