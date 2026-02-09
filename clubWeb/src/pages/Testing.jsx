import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faEnvelope,
  faPhone,
  faCalendarAlt,
  faVenusMars,
  faGraduationCap,
  faBriefcase,
  faMapMarkerAlt,
  faHome,
  faIdBadge,
  faLock,
  faCamera,
  faSave,
  faBuilding,
} from "@fortawesome/free-solid-svg-icons";
import "../assets/css/Profile.css";
import Innerbanner from "../components/Innerbanner";

const Profile = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [profileImage, setProfileImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showToast, setShowToast] = useState(false);
  const [profile, setProfile] = useState(null);

  // ✅ Fetch profile data
  useEffect(() => {
    const memberInfo = JSON.parse(localStorage.getItem("memberInfo"));
    if (!memberInfo || !memberInfo.mId) {
      console.error("No member info found in localStorage");
      setLoading(false);
      return;
    }

    fetch(`http://localhost:5000/api/profile/${memberInfo.mId}`)
      .then((res) => res.json())
      .then((data) => {
        setProfile(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching profile:", err);
        setLoading(false);
      });
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setProfileImage(URL.createObjectURL(file));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2500);
  };

  const renderInfoCard = (icon, label, value) => (
    <div className="info-card">
      <div className="info-icon">
        <FontAwesomeIcon icon={icon} />
      </div>
      <div className="info-content">
        <strong>{label}:</strong> <span>{value || "—"}</span>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="profile-page shimmer-loader">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="shimmer-box"></div>
        ))}
      </div>
    );
  }

  if (!profile) {
    return <p style={{ textAlign: "center", marginTop: "50px" }}>No profile found.</p>;
  }

  return (
    <>
      <Innerbanner
        bigTitle="My Profile"
        smallTitle="Member Details"
        breadcrumb="Profile"
      />

      <div className="profile-page">
        {/* Sidebar */}
        <div className="profile-sidebar">
          <button
            className={`tab-btn ${activeTab === "profile" ? "active" : ""}`}
            onClick={() => setActiveTab("profile")}
          >
            <FontAwesomeIcon icon={faUser} /> Profile
          </button>
          <button
            className={`tab-btn ${activeTab === "edit" ? "active" : ""}`}
            onClick={() => setActiveTab("edit")}
          >
            <FontAwesomeIcon icon={faIdBadge} /> Edit Profile
          </button>
          <button
            className={`tab-btn ${activeTab === "certificates" ? "active" : ""}`}
            onClick={() => setActiveTab("certificates")}
          >
            <FontAwesomeIcon icon={faBriefcase} /> Certificates
          </button>
          <button
            className={`tab-btn ${activeTab === "password" ? "active" : ""}`}
            onClick={() => setActiveTab("password")}
          >
            <FontAwesomeIcon icon={faLock} /> Change Password
          </button>
        </div>

        {/* Main Content */}
        <div className="profile-content">
          {/* 👤 PROFILE VIEW TAB */}
          {activeTab === "profile" && (
            <>
              <h2 className="section-title">Personal Information</h2>

              <div className="profile-photo-name">
                <div className="photo-circle">
                  {profileImage ? (
                    <img src={profileImage} alt="Profile" />
                  ) : (
                    "Photo"
                  )}
                  <label htmlFor="upload" className="upload-icon">
                    <FontAwesomeIcon icon={faCamera} />
                  </label>
                  <input
                    id="upload"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                </div>
              </div>

              <div className="info-grid">
                {renderInfoCard(faUser, "Name", `${profile.firstname || ""} ${profile.lastname || ""}`.trim())}
                {renderInfoCard(faEnvelope, "Email", profile.email)}
                {renderInfoCard(faPhone, "Phone", profile.phone)}
                {renderInfoCard(faCalendarAlt, "Date of Birth", profile.dob)}
                {renderInfoCard(faVenusMars, "Gender", profile.gender)}
                {renderInfoCard(faGraduationCap, "Qualification", profile.qualification)}
                {renderInfoCard(faBriefcase, "Occupation", profile.occupation)}
                {renderInfoCard(faIdBadge, "Designation", profile.designation)}
              </div>

              <h2 className="section-title">Address Details</h2>
              <div className="info-grid">
                {renderInfoCard(faBuilding, "Club Address", profile.club_address)}
                {renderInfoCard(faHome, "Employer Address", profile.employer_address)}
              </div>

              <h2 className="section-title">Membership Information</h2>
              <div className="info-grid">
                {renderInfoCard(faIdBadge, "Member of any Club", profile.is_member === "yes" ? "Yes" : "No")}
                {renderInfoCard(faIdBadge, "Disqualified / Suspended", profile.is_disqualified === "yes" ? "Yes" : "No")}
                {renderInfoCard(faUser, "Username", profile.username)}
              </div>
            </>
          )}

          {/* ✏️ EDIT PROFILE TAB */}
          {activeTab === "edit" && (
            <div className="edit-section">
              <h2 className="section-title">Edit Profile</h2>
              <form className="edit-form" onSubmit={handleSave}>
                <div className="form-grid">
                  <div className="form-item">
                    <FontAwesomeIcon icon={faUser} />
                    <input type="text" defaultValue={profile.firstname} placeholder="First Name" />
                  </div>
                  <div className="form-item">
                    <FontAwesomeIcon icon={faUser} />
                    <input type="text" defaultValue={profile.lastname} placeholder="Last Name" />
                  </div>
                  <div className="form-item">
                    <FontAwesomeIcon icon={faEnvelope} />
                    <input type="email" defaultValue={profile.email} placeholder="Email" />
                  </div>
                  <div className="form-item">
                    <FontAwesomeIcon icon={faPhone} />
                    <input type="text" defaultValue={profile.phone} placeholder="Phone" />
                  </div>
                  <div className="form-item">
                    <FontAwesomeIcon icon={faCalendarAlt} />
                    <input type="date" defaultValue={profile.dob} />
                  </div>
                  <div className="form-item">
                    <FontAwesomeIcon icon={faVenusMars} />
                    <select defaultValue={profile.gender}>
                      <option value="">Select Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="form-item">
                    <FontAwesomeIcon icon={faGraduationCap} />
                    <input type="text" defaultValue={profile.qualification} placeholder="Qualification" />
                  </div>
                  <div className="form-item">
                    <FontAwesomeIcon icon={faBriefcase} />
                    <input type="text" defaultValue={profile.occupation} placeholder="Occupation" />
                  </div>
                  <div className="form-item">
                    <FontAwesomeIcon icon={faIdBadge} />
                    <input type="text" defaultValue={profile.designation} placeholder="Designation" />
                  </div>
                  <div className="form-item">
                    <FontAwesomeIcon icon={faBuilding} />
                    <textarea defaultValue={profile.club_address} placeholder="Club Address"></textarea>
                  </div>
                  <div className="form-item">
                    <FontAwesomeIcon icon={faHome} />
                    <textarea defaultValue={profile.employer_address} placeholder="Employer Address"></textarea>
                  </div>
                  <div className="form-item">
                    <FontAwesomeIcon icon={faIdBadge} />
                    <select defaultValue={profile.is_member}>
                      <option value="">Are you a member of any club?</option>
                      <option value="yes">Yes</option>
                      <option value="no">No</option>
                    </select>
                  </div>
                  <div className="form-item">
                    <FontAwesomeIcon icon={faIdBadge} />
                    <select defaultValue={profile.is_disqualified}>
                      <option value="">Ever Disqualified / Suspended?</option>
                      <option value="yes">Yes</option>
                      <option value="no">No</option>
                    </select>
                  </div>
                  <div className="form-item">
                    <FontAwesomeIcon icon={faUser} />
                    <input type="text" defaultValue={profile.username} placeholder="Username" />
                  </div>
                </div>
                <button className="save-btn" type="submit">
                  <FontAwesomeIcon icon={faSave} /> Save Changes
                </button>
              </form>
            </div>
          )}

          {/* 🪪 CERTIFICATES TAB */}
          {activeTab === "certificates" && (
            <div className="certificate-section">
              <h2 className="section-title">Certificate Preview</h2>
              <div className="certificate-box">
                <p>
                  <strong>Name:</strong> {profile.firstname} {profile.lastname}
                </p>
                <p>
                  <strong>Username:</strong> {profile.username}
                </p>
                <p>Certificate Template Coming Soon...</p>
              </div>
            </div>
          )}

          {/* 🔒 CHANGE PASSWORD TAB */}
          {activeTab === "password" && (
            <div className="password-section">
              <h2 className="section-title">Change Password</h2>
              <form className="password-form">
                <div className="form-row">
                  <label>Current Password:</label>
                  <input type="password" placeholder="Enter current password" />
                </div>
                <div className="form-row">
                  <label>New Password:</label>
                  <input type="password" placeholder="Enter new password" />
                </div>
                <div className="form-row">
                  <label>Confirm Password:</label>
                  <input type="password" placeholder="Confirm new password" />
                </div>
                <button className="save-btn">Update Password</button>
              </form>
            </div>
          )}
        </div>

        {showToast && <div className="toast-msg">✅ Profile Saved Successfully!</div>}
      </div>
    </>
  );
};

export default Profile;
