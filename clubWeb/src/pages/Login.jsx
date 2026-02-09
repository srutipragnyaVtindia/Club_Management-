import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaLock } from "react-icons/fa";
import Swal from "sweetalert2";
import Innerbanner from "../components/Innerbanner";


// ✅ API Base from ENV
const API_BASE = import.meta.env.VITE_API_BASE_URL;


const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((s) => ({ ...s, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.username.trim()) newErrors.username = "Username is required";
    if (!formData.password.trim()) newErrors.password = "Password is required";
    return newErrors;
  };

  const showAlert = (title, text, icon = "info") => {
    Swal.fire({
      title,
      text,
      icon,
      confirmButtonColor: "#3085d6",
      confirmButtonText: "OK",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length !== 0) return;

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
        }

        window.dispatchEvent(new Event("storageUpdate"));

        Swal.fire({
          title: "Login Successful!",
          text: result.message || "Welcome back!",
          icon: "success",
          timer: 2000,
          showConfirmButton: false,
        });

        setTimeout(() => {
          navigate("/member/profile");
        }, 2000);
      } else {
        // ✅ Order fixed so rejection comes before invalid
        if (msg.includes("rejected")) {
          Swal.fire({
            title: "Application Rejected",
            html: `<p style="font-size:16px;">Your membership application has been rejected.</p>
             ${
               rejectReason
                 ? `<p style="margin-top:10px;color:red;"><strong>Reason:</strong> ${rejectReason}</p>`
                 : result.message
             }`,
            icon: "error",
            confirmButtonColor: "#d33",
            confirmButtonText: "OK",
          });
        } else if (msg.includes("invalid")) {
          showAlert(
            "Invalid Credentials",
            "Please check your username or password.",
            "error"
          );
        } else if (msg.includes("pending")) {
          showAlert(
            "Application Pending",
            "Your membership is under review.",
            "info"
          );
        } else if (msg.includes("inactive")) {
          showAlert(
            "Account Inactive",
            "Your account is currently inactive.",
            "warning"
          );
        } else if (msg.includes("not registered")) {
          showAlert(
            "Not Registered",
            "No account found with this username.",
            "question"
          );
        } else {
          showAlert("Login Failed", result.message || "Please try again.", "error");
        }
      }
    } catch (error) {
      showAlert("Error", "Unable to connect to the server.", "error");
      console.error("Login Error:", error);
    }
  };

  return (
    <>
      <Innerbanner bigTitle="Login" smallTitle="Login" breadcrumb="Login" />

      <section
        className="location-one"
        style={{ backgroundImage: "url(assets/images/background/5.jpg)" }}
      >
        <div className="auto-container">
          <div className="row clearfix">
            <div className="location-one_map-column col-lg-6 col-md-8 col-sm-12 mx-auto">
              <div
                className="contact-form p-5 shadow-lg rounded"
                style={{ backgroundColor: "rgba(255, 255, 255, 0.95)" }}
              >
                <div className="sec-title title-anim text-center mb-4">
                  <div className="sec-title_title">Welcome Back</div>
                  <h3 className="sec-title_heading">Login to Your Account</h3>
                </div>

                <form onSubmit={handleSubmit} id="login-form">
                  <div className="row clearfix">
                    {/* Username */}
                    <div className="col-12 form-group position-relative mb-4">
                      <FaUser
                        style={{
                          position: "absolute",
                          top: "50%",
                          left: "25px",
                          transform: "translateY(-50%)",
                          color: "#000",
                          fontSize: "18px",
                          zIndex: 2,
                        }}
                      />
                      <input
                        type="text"
                        name="username"
                        placeholder="Username"
                        value={formData.username}
                        onChange={handleChange}
                        className="form-control ps-5"
                        style={{ borderRadius: "8px" }}
                      />
                      {errors.username && (
                        <small className="text-danger">{errors.username}</small>
                      )}
                    </div>

                    {/* Password */}
                    <div className="col-12 form-group position-relative mb-4">
                      <FaLock
                        style={{
                          position: "absolute",
                          top: "50%",
                          left: "25px",
                          transform: "translateY(-50%)",
                          color: "#000",
                          fontSize: "18px",
                          zIndex: 2,
                        }}
                      />
                      <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        className="form-control ps-5"
                        style={{ borderRadius: "8px" }}
                      />
                      {errors.password && (
                        <small className="text-danger">{errors.password}</small>
                      )}
                    </div>

                    {/* Submit */}
                    <div className="col-12 form-group">
                      <div className="button-box text-center">
                        <button type="submit" className="btn-style-one theme-btn">
                          <div className="btn-wrap">
                            <span className="text-one">Login</span>
                            <span className="text-two">Login</span>
                          </div>
                        </button>
                      </div>
                    </div>
                  </div>
                </form>

                <div className="text-center mt-3">
                  <p>
                    Don’t have an account?{" "}
                    <Link to="/register" className="text-primary fw-bold">
                      Register here
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Login;
