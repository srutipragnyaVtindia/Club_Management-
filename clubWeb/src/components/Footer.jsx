import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { useNavigate, Link } from "react-router-dom";
import "../assets/css/addition.css";

// ✅ API Base from ENV
const API_BASE = import.meta.env.VITE_API_BASE_URL;


const Footer = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [member, setMember] = useState(null);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("memberInfo"));
    setMember(stored);

    const handleStorageUpdate = () => {
      const updated = JSON.parse(localStorage.getItem("memberInfo"));
      setMember(updated);
    };

    window.addEventListener("storageUpdate", handleStorageUpdate);
    window.addEventListener("storage", handleStorageUpdate);

    return () => {
      window.removeEventListener("storageUpdate", handleStorageUpdate);
      window.removeEventListener("storage", handleStorageUpdate);
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((s) => ({ ...s, [name]: value }));
  };

  const validate = () => {
    if (!formData.username.trim()) {
      Swal.fire("Required", "Username is required.", "warning");
      return false;
    }
    if (!formData.password.trim()) {
      Swal.fire("Required", "Password is required.", "warning");
      return false;
    }
    return true;
  };

  const showAlert = (title, text, icon = "info") => {
    Swal.fire({
      title,
      html: text,
      icon,
      confirmButtonColor: "#3085d6",
      confirmButtonText: "OK",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      const msg = result.message?.toLowerCase() || "";
      const rejectReason =
        result.reject_cause ||
        result.reason ||
        result.data?.reject_cause ||
        "";

      if (result.success) {
        const userObj = result.user || result.data || result.member || null;
        if (userObj) {
          localStorage.setItem("memberInfo", JSON.stringify(userObj));
          window.dispatchEvent(new Event("storageUpdate"));
          setMember(userObj);
        }

        Swal.fire({
          title: "Login Successful!",
          text: result.message || "Welcome back!",
          icon: "success",
          timer: 1800,
          showConfirmButton: false,
        });

        setTimeout(() => navigate("/member/profile"), 1800);
      } else {
        if (msg.includes("rejected")) {
          Swal.fire({
            title: "Application Rejected",
            html: `<p style="font-size:16px;">Your membership application has been rejected.</p>
              ${rejectReason
                ? `<p style="margin-top:10px;color:red;"><strong>Reason:</strong> ${rejectReason}</p>`
                : result.message || ""
              }`,
            icon: "error",
            confirmButtonColor: "#d33",
          });
        } else if (msg.includes("pending")) {
          showAlert("Application Pending", "Your membership is under review.", "info");
        } else if (msg.includes("inactive")) {
          showAlert("Account Inactive", "Your account is currently inactive.", "warning");
        } else if (msg.includes("not registered")) {
          showAlert("Not Registered", "No account found with this username.", "question");
        } else if (msg.includes("invalid")) {
          showAlert("Invalid Credentials", "Please check your username or password.", "error");
        } else {
          showAlert("Login Failed", result.message || "Please try again.", "error");
        }
      }
    } catch (error) {
      console.error("Login Error:", error);
      Swal.fire("Error", "Unable to connect to the server.", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("memberInfo");
    window.dispatchEvent(new Event("storageUpdate"));
    setMember(null);
    navigate("/login");
  };

  const fullName = member
    ? [member.firstname, member.lastname].filter(Boolean).join(" ") ||
    member.name ||
    member.username
    : "";

  return (
    <footer className="footer-two">
      {/* Background Icons (animations remain untouched) */}
      <div className="footer-two_icon-one" style={{ backgroundImage: "url(assets/images/icons/icon-5.png)" }}></div>
      <div className="footer-two_icon-two" style={{ backgroundImage: "url(assets/images/icons/icon-5.png)" }}></div>
      <div className="footer-two_icon-three" style={{ backgroundImage: "url(assets/images/icons/icon-6.png)" }}></div>
      <div className="footer-two_icon-four" style={{ backgroundImage: "url(assets/images/icons/icon-6.png)" }}></div>
      <div className="footer-two_icon-five" style={{ backgroundImage: "url(assets/images/icons/icon-7.png)" }}></div>
      <div className="footer-two_icon-six" style={{ backgroundImage: "url(assets/images/icons/icon-8.png)" }}></div>
      <div className="footer-two_icon-seven" style={{ backgroundImage: "url(assets/images/icons/icon-9.png)" }}></div>
      <div className="footer-two_icon-eight" style={{ backgroundImage: "url(assets/images/icons/icon-10.png)" }}></div>

      <div className="auto-container">
        <div className="footer-two-widgets">
          <div className="row clearfix">
            {/* Column 1 */}
            <div className="big-column col-lg-6 col-md-12 col-sm-12">
              <div className="row clearfix">
                <div className="footer-two_column col-lg-7 col-md-6 col-sm-12">
                  <div className="footer-two-widget logo-widget">
                    <div className="footer-two_logo">
                      <a href="/"><img src="assets/photos/logo.png" alt="Union Club Logo" /></a>
                    </div>
                    <div className="footer-two_text">
                      Welcome to <strong>Union Club</strong> — a prestigious community
                      where professionals, entrepreneurs, and visionaries come
                      together to network, collaborate, and celebrate success.
                    </div>
                  </div>
                </div>

                <div className="footer-two_column col-lg-5 col-md-6 col-sm-12">
                  <div className="footer-two-widget links-widget">
                    <h4 className="footer-two_title">Quick Links</h4>
                    <ul className="footer-two_list">
                      <li><a href="/">Home</a></li>
                      <li><a href="/about-union-club">About Us</a></li>
                      <li><a href="/facilities">Facilities</a></li>
                      <li><a href="/gallery">Gallery</a></li>
                      <li><a href="/contact">Contact</a></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Column 2 */}
            <div className="big-column col-lg-6 col-md-12 col-sm-12">
              <div className="row clearfix">
                <div className="footer-two_column col-lg-6 col-md-6 col-sm-12">
                  <div className="footer-widget info-widget">
                    <h4 className="footer-two_title">Get in Touch</h4>
                    <ul className="footer-two_contact-list">
                      <li><span className="icon fa-solid fa-phone fa-fw"></span> +91 98765 43210</li>
                      <li>
                        <span className="icon fa-solid fa-envelope fa-fw"></span>
                        <a href="mailto:info@unionclub.com">info@unionclub.com</a>
                      </li>
                      <li>
                        <span className="icon fa-solid fa-map-marker fa-fw"></span>
                        Union Club House, Main Street, Bhubaneswar, India
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Login / Welcome */}
                <div className="footer-two_column col-lg-6 col-md-6 col-sm-12 position-relative">
                  <div className="footer-widget login-widget glass-card">
                    <h4 className="footer-two_title text-white mb-3">Member Login</h4>

                    {member ? (
                      <div className="welcome-box text-center">
                        <p className="welcome-text mb-2">
                          Welcome, <strong>{fullName}</strong>!
                        </p>
                        <div className="d-flex justify-content-center gap-3 mt-3">
                          <Link to="/member/profile" className="profile-btn px-4">
                            {/* <i className="fa-solid fa-id-card me-2"></i> Profile */}
                            <i className="fa-solid me-2"></i> Profile
                          </Link>
                          <button
                            className="logout-btn px-4"
                            onClick={handleLogout}
                          >
                            {/* <i className="fa-solid fa-right-from-bracket me-2"></i> Logout */}
                            <i className="fa-solid me-2"></i> Logout
                          </button>
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="member-login-form">
                        <div className="input-group mb-3">
                          <span className="input-group-text bg-white border-0">
                            <i className="fa-solid fa-user text-primary"></i>
                          </span>
                          <input
                            type="text"
                            name="username"
                            placeholder="Username"
                            value={formData.username}
                            onChange={handleChange}
                            className="form-control border-0 shadow-sm py-2"
                            disabled={loading}
                          />
                        </div>

                        <div className="input-group mb-3">
                          <span className="input-group-text bg-white border-0">
                            <i className="fa-solid fa-lock text-primary"></i>
                          </span>
                          <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            value={formData.password}
                            onChange={handleChange}
                            className="form-control border-0 shadow-sm py-2"
                            disabled={loading}
                          />
                        </div>

                        <button
                          type="submit"
                          className="btn w-100 login-btn"
                          disabled={loading}
                        >
                          {loading ? (
                            <>
                              <i className="fa-solid fa-spinner fa-spin me-2"></i> Logging in...
                            </>
                          ) : (
                            <>
                              <i className="fa-solid fa-right-to-bracket me-2"></i> Login
                            </>
                          )}
                        </button>
                      </form>
                    )}
                  </div>
                </div>


              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="auto-container">
          <div className="row clearfix">
            <div className="column col-lg-6 col-md-12 col-sm-12">
              <div className="copyright">
                © {new Date().getFullYear()} <strong>Union Club</strong>. All Rights Reserved.
              </div>
            </div>
            <div className="column col-lg-6 col-md-12 col-sm-12">
              <ul className="footer-bottom-nav">
                <li><a href="/terms">Terms & Conditions</a></li>
                <li><a href="/privacy">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
