import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Table } from "@themesberg/react-bootstrap";
import { faTint } from "@fortawesome/free-solid-svg-icons";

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
  faUsers,
  faWallet,
  faMoneyBillWave,
  faBeer,
  faUtensils,
  faBed,
  faBirthdayCake,
  faFolderOpen,
} from "@fortawesome/free-solid-svg-icons";
import "../assets/css/Profile.css";
import Innerbanner from "../components/Innerbanner";
import { Col, Row, Card } from "@themesberg/react-bootstrap";

// ✅ API Base from ENV
const API_BASE = import.meta.env.VITE_API_BASE_URL;


/* ===== Apex Chart Dynamic Import ===== */
function useApex() {
  const [ApexComp, setApexComp] = useState(undefined);
  useEffect(() => {
    let mounted = true;
    import("react-apexcharts")
      .then((mod) => mounted && setApexComp(() => mod.default))
      .catch(() => mounted && setApexComp(null));
    return () => (mounted = false);
  }, []);
  return ApexComp;
}

function getClubColor() {
  if (typeof window === "undefined") return "#8B0000";
  try {
    const css = getComputedStyle(document.documentElement).getPropertyValue("--club-primary");
    return css?.trim() || "#8B0000";
  } catch {
    return "#8B0000";
  }
}

/* ===== Bar Chart ===== */
function CustomBarChart({ categories = [], values = [], height = 320 }) {
  const ReactApexChart = useApex();
  const clubColor = getClubColor();

  if (ReactApexChart === undefined) return <div className="p-4 text-center">Loading chart...</div>;
  if (ReactApexChart === null)
    return (
      <div className="p-4 text-center text-muted">
        Chart library missing. Run <code>npm i apexcharts react-apexcharts</code>
      </div>
    );

  const options = {
    chart: { toolbar: { show: false }, zoom: { enabled: false } },
    plotOptions: { bar: { borderRadius: 8, columnWidth: "55%" } },
    dataLabels: { enabled: false },
    xaxis: { categories, labels: { rotate: -15 } },
    fill: {
      type: "gradient",
      gradient: {
        shade: "dark",
        type: "vertical",
        gradientToColors: ["#B22222"],
        opacityFrom: 0.9,
        opacityTo: 1,
      },
    },
    colors: [clubColor],
    tooltip: { y: { formatter: (val) => `₹${val}L` } },
  };

  const series = [{ name: "Transactions (₹ in Lakhs)", data: values }];
  return <ReactApexChart options={options} series={series} type="bar" height={height} />;
}

/* ===== Donut Chart ===== */
function CustomDonutChart({ labels = [], values = [], height = 320 }) {
  const ReactApexChart = useApex();

  if (ReactApexChart === undefined) return <div className="p-4 text-center">Loading chart...</div>;
  if (ReactApexChart === null)
    return (
      <div className="p-4 text-center text-muted">
        Chart library missing. Run <code>npm i apexcharts react-apexcharts</code>
      </div>
    );

  const options = {
    chart: { toolbar: { show: false } },
    labels,
    legend: { position: "bottom" },
    colors: ["#8B0000", "#C0392B", "#E74C3C", "#F39C12", "#D98880", "#CD6155"],
    plotOptions: {
      pie: {
        donut: {
          size: "65%",
          labels: {
            show: true,
            total: {
              show: true,
              label: "Total",
              fontSize: "15px",
              color: "#4a4a4a",
              formatter: () => `₹${values.reduce((a, b) => a + b, 0).toFixed(1)}L`,
            },
          },
        },
      },
    },
    tooltip: { y: { formatter: (val) => `₹${val}L` } },
  };

  return <ReactApexChart options={options} series={values} type="donut" height={height} />;
}

/* ===== Dashboard Tab Data ===== */
const categories = ["Bar", "Restaurant", "Room", "Celebration", "Banquet", "Other"];
const barValues = [2.5, 3.2, 1.1, 0.9, 1.5, 0.75];
const donutValues = [...barValues];

const Profile = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [profileImage, setProfileImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showToast, setShowToast] = useState(false);
  const [profile, setProfile] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [passwordMsg, setPasswordMsg] = useState("");

  //change password
  const handlePasswordChangeInput = (e) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    setPasswordMsg("");

    const { currentPassword, newPassword, confirmPassword } = passwordData;

    if (newPassword !== confirmPassword) {
      setPasswordMsg("❌ New and Confirm Password do not match.");
      return;
    }

    try {
      const response = await fetch(
        `${API_BASE}/member/profile/change-password/${profile.mId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ currentPassword, newPassword }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setPasswordMsg("✅ Password updated successfully!");
        setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
      } else {
        setPasswordMsg(`❌ ${data.message || "Failed to update password"}`);
      }
    } catch (err) {
      console.error(err);
      setPasswordMsg("❌ Something went wrong. Try again later.");
    }
  };

  //  debit/credit transactions
  const walletBalance = () => {
    if (!profile || !transactions) return 0;

    let balance = Number(profile.walletBalance || 0);

    transactions.forEach((t) => {
      const method = t.transactionMethod?.name?.toLowerCase(); // debit or credit
      const type = t.transactionType?.name?.toLowerCase(); // wallet, bar, etc.

      // If money is spent from wallet, subtract it
      if (method === "debit" && type === "wallet") {
        balance -= Number(t.amount);
      }

      // If money is added to wallet, add it
      if (method === "credit" && type === "wallet") {
        balance += Number(t.amount);
      }
    });

    return balance.toFixed(2);
  };

  // Compute dynamic categories and chart values
  const transactionCategories = [];
  const barChartValues = [];
  const donutChartValues = [];

  const debitTransactions = transactions?.filter(
    (t) => t.transactionMethod?.name.toLowerCase() === "debit"
  ) || [];

  const totalsByType = debitTransactions.reduce((acc, t) => {
    const typeName = t.transactionType?.name || "Other";
    if (!acc[typeName]) acc[typeName] = 0;
    acc[typeName] += t.amount;
    return acc;
  }, {});

  for (const [typeName, total] of Object.entries(totalsByType)) {
    transactionCategories.push(typeName);
    barChartValues.push(total);
    donutChartValues.push(total);
  }


  useEffect(() => {
    if (!profile?.mId) return;

    fetch(`${API_BASE}/transaction-member/member/${profile._id}`)
      .then((res) => res.json())
      .then((data) => setTransactions(data))
      .catch((err) => console.error("Error fetching member transactions:", err));
  }, [profile]);

  useEffect(() => {
    const memberInfo = JSON.parse(localStorage.getItem("memberInfo"));
    if (!memberInfo || !memberInfo.mId) {
      setLoading(false);
      return;
    }

    fetch(`${API_BASE}/member/profile/${memberInfo.mId}`)
      .then((res) => res.json())
      .then((data) => {
        setProfile(data);
        setLoading(false);

        // Set profile image if available
        if (data.member_image) {
          setProfileImage(
            data.member_image.startsWith("http")
              ? data.member_image
              : `${API_BASE}/${data.member_image.replace(/\\/g, "/")}`
          );
        }
      })
      .catch(() => setLoading(false));
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setProfileImage(URL.createObjectURL(file));
  };

  //edit
  const handleSave = async (e) => {
    e.preventDefault();
    if (!profile?.mId) return;

    const form = e.target;
    const formData = new FormData();

    // Append all fields
    for (let i = 0; i < form.elements.length; i++) {
      const el = form.elements[i];
      if (el.name) {
        if (el.type === "file" && el.files[0]) {
          formData.append(el.name, el.files[0]);
        } else if (el.type !== "file") {
          formData.append(el.name, el.value);
        }
      }
    }

    try {
      const res = await fetch(`${API_BASE}/member/profile/${profile.mId}`, {
        method: "PUT",
        body: formData,
      });

      if (!res.ok) throw new Error("Failed to update profile");

      const updatedProfile = await res.json();
      setProfile(updatedProfile);
      localStorage.setItem("user", JSON.stringify(updatedProfile));

      if (updatedProfile.member_image) {
        setProfileImage(updatedProfile.member_image);
      }

      setShowToast(true);
      setTimeout(() => setShowToast(false), 2500);
    } catch (err) {
      console.error("Error updating profile:", err);
      alert("Failed to update profile. Check console.");
    }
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

  if (loading) return <div className="profile-page shimmer-loader">Loading...</div>;
  if (!profile) return <p style={{ textAlign: "center", marginTop: "50px" }}>No profile found.</p>;

  return (
    <>
      <Innerbanner bigTitle="My Profile" smallTitle="Member Details" breadcrumb="Profile" />

      <div className="profile-page">
        {/* Sidebar */}
        <div className="profile-sidebar">
          <button
            className={`tab-btn ${activeTab === "dashboard" ? "active" : ""}`}
            onClick={() => setActiveTab("dashboard")}
          >
            <FontAwesomeIcon icon={faUsers} /> Dashboard
          </button>
          <button
            className={`tab-btn ${activeTab === "profile" ? "active" : ""}`}
            onClick={() => setActiveTab("profile")}
          >
            <FontAwesomeIcon icon={faUser} /> Profile
          </button>
          <button
            className={`tab-btn ${activeTab === "history" ? "active" : ""}`}
            onClick={() => setActiveTab("history")}
          >
            <FontAwesomeIcon icon={faUser} /> Transaction History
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
            <FontAwesomeIcon icon={faBriefcase} /> My ID Card
          </button>
          <button
            className={`tab-btn ${activeTab === "password" ? "active" : ""}`}
            onClick={() => setActiveTab("password")}
          >
            <FontAwesomeIcon icon={faLock} /> Change Password
          </button>
        </div>

        {/* Content */}
        <div className="profile-content">
          {/* 🏠 Dashboard Tab */}
          {activeTab === "dashboard" && (
            <>
              {/* 👤 Welcome Header */}
              <div className="dashboard-header mb-4 d-flex align-items-center gap-3">
                <div className="photo-circle small">
                  {profileImage ? (
                    <img src={profileImage} alt="Profile" />
                  ) : (
                    <span>{profile.firstname?.charAt(0)}</span>
                  )}
                </div>
                <div className="welcome-text">
                  <h2 className="fw-bold mb-1">Welcome back, {profile.firstname}!</h2>
                  <p className="text-muted mb-0">
                    Here’s your latest membership summary and activity.
                  </p>
                </div>
              </div>

              {/* ✅ Modern Summary Cards */}
              {/* First Row: Constant Cards */}
              <Row className="gx-4">
                {[
                  {
                    label: "Membership ID",
                    value: profile.membershipId || "N/A",
                    icon: "💳",
                    gradient: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
                  },
                  {
                    label: "Wallet Balance",
                    value: `₹${profile.walletBalance || "0.00"}`,
                    icon: "💰",
                    gradient: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
                  },
                  {
                    label: "Total Transactions",
                    value: transactions?.length || 0,
                    icon: "📄",
                    gradient: "linear-gradient(135deg, #f7971e 0%, #ffd200 100%)",
                  },
                  {
                    label: "Valid Till",
                    value: profile.validity
                      ? new Date(profile.validity).toLocaleDateString()
                      : "Life Member",
                    icon: "📅",
                    gradient: "linear-gradient(135deg, #00c6ff 0%, #0072ff 100%)",
                  },
                ].map((item, index) => (
                  <Col key={index} md={3} sm={6}>
                    <div
                      className="p-3 rounded-4 text-white shadow-sm hover-scale"
                      style={{
                        background: item.gradient,
                        minHeight: "120px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
                      }}
                    >
                      <div className="d-flex align-items-center mb-2">
                        <span style={{ fontSize: "1.8rem", marginRight: "10px" }}>{item.icon}</span>
                        <h6 className="fw-semibold mb-0">{item.label}</h6>
                      </div>
                      <h4 className="fw-bold mb-0">{item.value}</h4>
                    </div>
                  </Col>
                ))}
              </Row>



              {/* Second Row: Dynamic Debit Cards */}
              {transactions?.some((t) => t.transactionMethod?.name.toLowerCase() === "debit") && (
                <Row className="g-4 mb-4">
                  {transactions
                    .filter((t) => t.transactionMethod?.name.toLowerCase() === "debit")
                    .reduce((acc, t) => {
                      const typeName = t.transactionType?.name || "Other";
                      const existing = acc.find((a) => a.typeName === typeName);
                      if (existing) existing.total += t.amount;
                      else acc.push({ typeName, total: t.amount });
                      return acc;
                    }, [])
                    .map((item, index) => (
                      <Col key={`debit-${index}`} md={3} sm={6}>
                        <div
                          className="p-3 rounded-4 text-white shadow-sm hover-scale"
                          style={{
                            background: "linear-gradient(135deg, #FF416C 0%, #FF4B2B 100%)",
                            minHeight: "120px",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
                          }}
                        >
                          <div className="d-flex align-items-center mb-2">
                            <span style={{ fontSize: "1.8rem", marginRight: "10px" }}>💳</span>
                            <h6 className="fw-semibold mb-0">{item.typeName}</h6>
                          </div>
                          <h4 className="fw-bold mb-0">₹{item.total}</h4>
                        </div>
                      </Col>
                    ))}
                </Row>
              )}



              {/* ✅ Charts Section */}
              <Row className="mt-4">
                <Col xs={12} lg={8} className="mb-4">
                  <Card className="shadow-lg border-0 rounded-4 glass-card">
                    <Card.Body>
                      <h5
                        className="fw-bold mb-3"
                        style={{ color: "var(--club-primary)" }}
                      >
                        📊 Transaction Overview
                      </h5>
                      <CustomBarChart
                        categories={transactionCategories}
                        values={barChartValues}
                        height={340}
                      />

                    </Card.Body>
                  </Card>
                </Col>

                <Col xs={12} lg={4} className="mb-4">
                  <Card className="shadow-lg border-0 rounded-4 glass-card">
                    <Card.Body>
                      <h5
                        className="fw-bold mb-3"
                        style={{ color: "var(--club-primary)" }}
                      >
                        🍸 Transaction Share
                      </h5>
                      <CustomDonutChart
                        labels={transactionCategories}
                        values={donutChartValues}
                        height={340}
                      />
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </>
          )}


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
                {renderInfoCard(faTint, "Blood Group", profile.blood_group)}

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
                    <input type="text" name="firstname" defaultValue={profile.firstname} placeholder="First Name" />
                  </div>

                  <div className="form-item">
                    <FontAwesomeIcon icon={faUser} />
                    <input type="text" name="lastname" defaultValue={profile.lastname} placeholder="Last Name" />
                  </div>

                  <div className="form-item">
                    <FontAwesomeIcon icon={faEnvelope} />
                    <input type="email" name="email" defaultValue={profile.email} placeholder="Email" />
                  </div>

                  <div className="form-item">
                    <FontAwesomeIcon icon={faPhone} />
                    <input type="text" name="phone" defaultValue={profile.phone} placeholder="Phone" />
                  </div>

                  <div className="form-item">
                    <FontAwesomeIcon icon={faCalendarAlt} />
                    <input type="date" name="dob" defaultValue={profile.dob} />
                  </div>
                  <div className="form-item">
                    <FontAwesomeIcon icon={faTint} />
                    <select name="blood_group" defaultValue={profile.blood_group}>
                      <option value="">Select Blood Group</option>
                      <option value="A+">A+</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                      <option value="B-">B-</option>
                      <option value="AB+">AB+</option>
                      <option value="AB-">AB-</option>
                      <option value="O+">O+</option>
                      <option value="O-">O-</option>
                    </select>
                  </div>

                  <div className="form-item">
                    <FontAwesomeIcon icon={faVenusMars} />
                    <select name="gender" defaultValue={profile.gender}>
                      <option value="">Select Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="form-item">
                    <FontAwesomeIcon icon={faGraduationCap} />
                    <input type="text" name="qualification" defaultValue={profile.qualification} placeholder="Qualification" />
                  </div>

                  <div className="form-item">
                    <FontAwesomeIcon icon={faBriefcase} />
                    <input type="text" name="occupation" defaultValue={profile.occupation} placeholder="Occupation" />
                  </div>

                  <div className="form-item">
                    <FontAwesomeIcon icon={faIdBadge} />
                    <input type="text" name="designation" defaultValue={profile.designation} placeholder="Designation" />
                  </div>

                  <div className="form-item">
                    <FontAwesomeIcon icon={faBuilding} />
                    <textarea name="club_address" defaultValue={profile.club_address} placeholder="Club Address"></textarea>
                  </div>

                  <div className="form-item">
                    <FontAwesomeIcon icon={faHome} />
                    <textarea name="employer_address" defaultValue={profile.employer_address} placeholder="Employer Address"></textarea>
                  </div>

                  <div className="form-item">
                    <FontAwesomeIcon icon={faIdBadge} />
                    <select name="is_member" defaultValue={profile.is_member}>
                      <option value="">Are you a member of any club?</option>
                      <option value="yes">Yes</option>
                      <option value="no">No</option>
                    </select>
                  </div>

                  <div className="form-item">
                    <FontAwesomeIcon icon={faIdBadge} />
                    <select name="is_disqualified" defaultValue={profile.is_disqualified}>
                      <option value="">Ever Disqualified / Suspended?</option>
                      <option value="yes">Yes</option>
                      <option value="no">No</option>
                    </select>
                  </div>

                  <div className="form-item">
                    <FontAwesomeIcon icon={faUser} />
                    <input type="text" name="username" defaultValue={profile.username} placeholder="Username" />
                  </div>

                  <div className="form-item">
                    <FontAwesomeIcon icon={faCamera} />
                    <input type="file" id="upload" name="member_image" accept="image/*" onChange={handleImageChange} />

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
              <h2 className="section-title">My ID Card</h2>

              <div
                className="certificate-box"
                style={{ position: "relative", width: "400px", height: "600px" }}
              >
                {/* Background */}
                <img
                  src="/uploads/uniontemplate.png"
                  alt="ID Card"
                  style={{ width: "100%", height: "100%", borderRadius: "12px" }}
                />

                {/* ✅ Dynamic Profile Photo */}
                <div
                  style={{
                    position: "absolute",
                    top: "165px",
                    left: "140px",
                    width: "120px",
                    height: "120px",
                    borderRadius: "50%",
                    overflow: "hidden",
                    border: "3px solid #fff",
                    background: "#eee",
                  }}
                >
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt="Member"
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  ) : (
                    <div
                      style={{
                        width: "100%",
                        height: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: "bold",
                      }}
                    >
                      {profile.firstname?.charAt(0)}
                    </div>
                  )}
                </div>

                {/* Text Overlay */}
                <div
                  style={{
                    position: "absolute",
                    top: "315px",
                    left: "80px",
                    color: "#fff",
                    fontWeight: "600",
                    textShadow: "1px 1px 3px rgba(0,0,0,0.7)",
                  }}
                >
                  <p>Name: {profile.firstname} {profile.lastname}</p>
                  <p>Member ID: {profile.membershipId}</p>
                  <p>Member Type: {profile.memberCategoryName || "N/A"}</p>
                  <p>Phone: {profile.phone}</p>
                  <p>Blood Group: {profile.blood_group || "—"}</p>
                </div>
              </div>
            </div>
          )}



          {/* Transaction History */}
          {activeTab === "history" && (
            <div className="certificate-section">
              <h2 className="section-title">Transaction History</h2>
              <Table bordered hover responsive>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Date</th>
                    <th>Method</th>
                    <th>Type</th>
                    <th>Amount</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.length > 0 ? (
                    transactions.map((t, i) => (
                      <tr key={t._id}>
                        <td>{i + 1}</td>
                        <td>{new Date(t.createdAt).toLocaleDateString()}</td>
                        <td>{t.transactionMethod?.name || "—"}</td>
                        <td>{t.transactionType?.name || "—"}</td>
                        <td>₹{t.amount}</td>
                        <td>{t.Description || "—"}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="text-center">
                        No transactions found
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </div>
          )}

          {/* 🔒 Change Password */}
          {activeTab === "password" && (
            <div className="password-section">
              <h2 className="section-title">Change Password</h2>

              {passwordMsg && (
                <p
                  style={{
                    color: passwordMsg.includes("✅") ? "green" : "red",
                    fontWeight: "500",
                    marginBottom: "10px",
                  }}
                >
                  {passwordMsg}
                </p>
              )}

              <form className="password-form" onSubmit={handlePasswordUpdate}>
                <div className="form-grid">
                  <div className="form-item">
                    <FontAwesomeIcon icon={faLock} />
                    <input
                      type="password"
                      name="currentPassword"
                      placeholder="Current Password"
                      value={passwordData.currentPassword}
                      onChange={handlePasswordChangeInput}
                      required
                    />
                  </div>

                  <div className="form-item">
                    <FontAwesomeIcon icon={faLock} />
                    <input
                      type="password"
                      name="newPassword"
                      placeholder="New Password"
                      value={passwordData.newPassword}
                      onChange={handlePasswordChangeInput}
                      required
                    />
                  </div>

                  <div className="form-item">
                    <FontAwesomeIcon icon={faLock} />
                    <input
                      type="password"
                      name="confirmPassword"
                      placeholder="Confirm Password"
                      value={passwordData.confirmPassword}
                      onChange={handlePasswordChangeInput}
                      required
                    />
                  </div>
                </div>

                <button className="save-btn" type="submit">
                  <FontAwesomeIcon icon={faSave} /> Update Password
                </button>
              </form>
            </div>
          )}

        </div>

        {showToast && <div className="toast-msg">✅ Profile Saved Successfully!</div>}
      </div>

      {/* Extra Dashboard Styles */}
      <style>{`
        .dashboard-header {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 25px;
        }
        .dashboard-header .photo-circle.small {
          width: 70px;
          height: 70px;
          font-size: 1.6rem;
        }
        .welcome-text h2 {
          color: var(--club-primary);
          margin: 0;
          font-weight: 700;
        }
        .welcome-text p {
          color: #666;
          margin: 0;
        }
        .hover-scale {
          transition: all 0.25s ease-in-out;
        }
        .hover-scale:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 8px 22px rgba(0,0,0,0.12) !important;
        }
        .glass-card {
          background: rgba(255, 255, 255, 0.93);
          backdrop-filter: blur(8px);
        }
      `}</style>
    </>
  );
};

export default Profile;
