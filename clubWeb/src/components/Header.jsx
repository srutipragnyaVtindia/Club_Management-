// clubWeb/src/components/Header.jsx
import React, { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { isLoggedIn, logout, getMemberInfo } from "../utils/auth";

// ✅ API Base from ENV
const API_BASE = import.meta.env.VITE_API_BASE_URL;
const ASSET_BASE = import.meta.env.VITE_ASSET_BASE_URL;

const Header = () => {
  const navigate = useNavigate();
  const [loggedIn, setLoggedIn] = useState(isLoggedIn());
  const [member, setMember] = useState(getMemberInfo());
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  // ✅ Sync header instantly after login/logout
  useEffect(() => {
    const handleStorageUpdate = () => {
      setLoggedIn(isLoggedIn());
      setMember(getMemberInfo());
      setShowDropdown(false);
    };

    handleStorageUpdate();
    window.addEventListener("storageUpdate", handleStorageUpdate);
    window.addEventListener("storage", handleStorageUpdate);

    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("storageUpdate", handleStorageUpdate);
      window.removeEventListener("storage", handleStorageUpdate);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // ✅ Proper logout (refresh header instantly)
  const handleLogout = () => {
    logout();
    setShowDropdown(false);
    window.dispatchEvent(new Event("storageUpdate"));
    navigate("/login");
  };

  const toggleDropdown = (e) => {
    e.stopPropagation();
    setShowDropdown((prev) => !prev);
  };

  // ✅ Compute member photo URL (with fallback)
  const memberPhoto = member?.member_image
  ? member.member_image.startsWith("http")
    ? member.member_image
    : `${ASSET_BASE}/${member.member_image.replace(/\\/g, "/")}`
  : null;

  // ✅ Compute Initial Letter properly (handles spaces/null)
  const memberInitial =
    member?.name && member.name.trim().length > 0
      ? member.name.trim().charAt(0).toUpperCase()
      : member?.username
        ? member.username.trim().charAt(0).toUpperCase()
        : "M";

  return (
    <header className="main-header">
      <div className="header-upper">
        <div className="auto-container">
          <div className="d-flex justify-content-between align-items-center flex-wrap">

            {/* Logo */}
            <div className="logo-box">
              <div className="logo">
                <Link to="/">
                  <img
                    src="/assets/photos/logo.png"
                    alt="Logo"
                    title="Union Club"
                    style={{ height: "60px" }}
                  />
                </Link>
              </div>
            </div>

            {/* Navigation */}
            <div className="nav-outer">
              <nav className="main-menu navbar-expand-md">
                <ul className="navigation clearfix">
                  <li><Link to="/">Home</Link></li>
                  <li className="dropdown">
                    <Link to="#">About Us</Link>
                    <ul className="submenu">
                      <li><Link to="/aboutpage">About Union Club</Link></li>
                      <li><Link to="/teampage">Our Teams</Link></li>
                    </ul>
                  </li>
                  <li className="dropdown">
                    <Link to="#">Facilities</Link>
                    <ul className="submenu">
                      <li><Link to="/ClubHouse">ClubHouse </Link></li>
                      <li><Link to="/sportsandfitness">Sports & Fitness </Link></li>
                    </ul>
                  </li>
                  <li className="dropdown">
                    <Link to="#">Membership</Link>
                    <ul className="submenu">
                      <li><Link to="/register">Join the Club </Link></li>
                      <li><Link to="/memberlist">Member Lists </Link></li>
                    </ul>
                  </li>
                  <li className="dropdown">
                    <Link to="#">Gallery</Link>
                    <ul className="submenu">
                      <li><Link to="/gallery">Photos </Link></li>
                      <li><Link to="/video">Videos </Link></li>
                    </ul>
                  </li>

                  <li><Link to="/contact">Contact</Link></li>
                </ul>
              </nav>
            </div>

            {/* Member Info / Login */}
            <div className="outer-box d-flex align-items-center flex-wrap">
              {loggedIn && member ? (
                <div className="position-relative" ref={dropdownRef}>
                  <div
                    onClick={toggleDropdown}
                    className="d-flex align-items-center gap-2"
                    style={{ cursor: "pointer" }}
                  >
                    {memberPhoto ? (
                      <img
                        src={memberPhoto}
                        alt="Member"
                        className="rounded-circle border"
                        style={{
                          width: "45px",
                          height: "45px",
                          objectFit: "cover",
                        }}
                      />
                    ) : (
                      <div
                        className="rounded-circle bg-secondary d-flex justify-content-center align-items-center text-white"
                        style={{
                          width: "45px",
                          height: "45px",
                          fontSize: "18px",
                          textTransform: "uppercase",
                        }}
                      >
                        {memberInitial}
                      </div>
                    )}

                    <div className="text-dark fw-semibold">
                      {member?.name || member?.username}
                    </div>
                  </div>

                  {/* Dropdown (opens only on click) */}
                  {showDropdown && (
                    <div
                      className="position-absolute shadow rounded bg-white mt-2"
                      style={{
                        right: 0,
                        zIndex: 9999,
                        width: "180px",
                        border: "1px solid #eee",
                      }}
                    >
                      <ul className="list-unstyled mb-0">
                        <li>
                          <Link
                            to="/member/profile"
                            className="dropdown-item d-block px-3 py-2 text-dark text-decoration-none"
                            onClick={() => setShowDropdown(false)}
                          >
                            Profile
                          </Link>
                        </li>

                        <li><hr className="my-1" /></li>
                        <li>
                          <button
                            onClick={handleLogout}
                            className="dropdown-item d-block w-100 text-start px-3 py-2 text-danger border-0 bg-white"
                          >
                            Logout
                          </button>
                        </li>
                      </ul>
                    </div>
                  )}
                </div>
              ) : (
                <div className="appointmeny_button-box">
                  <Link to="/login" className="theme-btn btn-style-one">
                    <span className="btn-wrap">
                      <span className="text-one">Member Login</span>
                      <span className="text-two">Member Login</span>
                    </span>
                  </Link>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
