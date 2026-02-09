import React, { useState, useEffect } from "react";
import Innerbanner from "../components/Innerbanner";

const API_BASE = import.meta.env.VITE_API_BASE_URL;

const Register = () => {
  const [formKey, setFormKey] = useState(Date.now());
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    phone: "",
    dob: "",
    blood_group: "", 
    gender: "",
    qualification: "",
    occupation: "",
    designation: "",
    member_image: null,
    club_address: "",
    employer_address: "",
    is_member: "",
    is_disqualified: "",
    username: "",
    password: "",
    memberCategory: "",
    membershipPlan: "",
  });

  const [errors, setErrors] = useState({});
  const [categories, setCategories] = useState([]);
  const [plans, setPlans] = useState([]);

  /* ================= FETCH MEMBER CATEGORIES ================= */
  useEffect(() => {
    const controller = new AbortController();

    fetch(`${API_BASE}/members/categories`, {
      signal: controller.signal,
    })
      .then((res) => res.json())
      .then(setCategories)
      .catch((err) => {
        if (err.name !== "AbortError") {
          console.error("Error fetching categories:", err);
        }
      });

    return () => controller.abort();
  }, []);

  /* ================= FETCH PLANS BY CATEGORY ================= */
  useEffect(() => {
    if (!formData.memberCategory) {
      setPlans([]);
      return;
    }

    const controller = new AbortController();

    fetch(`${API_BASE}/members/plans`, {
      signal: controller.signal,
    })
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.filter(
          (p) => p.memberCategory?._id === formData.memberCategory
        );
        setPlans(filtered);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          console.error("Error fetching plans:", err);
        }
      });

    return () => controller.abort();
  }, [formData.memberCategory]);

  /* ================= HANDLE INPUT CHANGE ================= */
  const handleChange = (e) => {
    const { name, value, type, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "file" ? files[0] : value,
    }));
  };

  /* ================= FORM VALIDATION ================= */
  const validate = () => {
    const newErrors = {};

    if (!formData.firstname.trim()) newErrors.firstname = "First name is required";
    if (!formData.lastname.trim()) newErrors.lastname = "Last name is required";

    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Invalid email format";

    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^[0-9]{10}$/.test(formData.phone))
      newErrors.phone = "Phone must be 10 digits";

    if (!formData.dob) newErrors.dob = "Date of birth is required";
    if (!formData.gender) newErrors.gender = "Gender is required";
    if (!formData.blood_group) newErrors.blood_group = "Blood group is required"; // ✅ NEw
    if (!formData.qualification.trim()) newErrors.qualification = "Qualification is required";
    if (!formData.occupation.trim()) newErrors.occupation = "Occupation is required";
    if (!formData.designation.trim()) newErrors.designation = "Designation is required";

    if (!formData.member_image) newErrors.member_image = "Member image is required";
    else if (formData.member_image.size > 2 * 1024 * 1024)
      newErrors.member_image = "Image must be under 2MB";

    if (!formData.club_address.trim()) newErrors.club_address = "Club address is required";
    if (!formData.employer_address.trim()) newErrors.employer_address = "Employer address is required";

    if (!formData.is_member) newErrors.is_member = "Please select an option";
    if (!formData.is_disqualified) newErrors.is_disqualified = "Please select an option";

    if (!formData.username.trim()) newErrors.username = "Username is required";

    if (!formData.password.trim()) newErrors.password = "Password is required";
    else if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

    if (!formData.memberCategory)
      newErrors.memberCategory = "Please select a member category";

    if (!formData.membershipPlan)
      newErrors.membershipPlan = "Please select a membership plan";

    return newErrors;
  };

  /* ================= SUBMIT HANDLER ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length !== 0) return;

    setLoading(true);

    const dataToSend = new FormData();
    Object.entries(formData).forEach(([key, value]) =>
      dataToSend.append(key, value)
    );
    dataToSend.append("source", "website");

    try {
      const response = await fetch(`${API_BASE}/members`, {
        method: "POST",
        body: dataToSend,
      });

      const result = await response.json();

      if (!response.ok) throw new Error(result.message);

      alert("✅ Registration successful! Waiting for admin approval.");

      setFormData({
        firstname: "",
        lastname: "",
        email: "",
        phone: "",
        dob: "",
        blood_group: "",     
        gender: "",
        qualification: "",
        occupation: "",
        designation: "",
        member_image: null,
        club_address: "",
        employer_address: "",
        is_member: "",
        is_disqualified: "",
        username: "",
        password: "",
        memberCategory: "",
        membershipPlan: "",
      });

      setPlans([]);
      setErrors({});
      setFormKey(Date.now()); // reset file input
    } catch (err) {
      console.error(err);
      alert(`❌ ${err.message || "Something went wrong"}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Innerbanner bigTitle="Register" smallTitle="Register" breadcrumb="Register" />

      <section className="location-one" id="contact">
        <div className="auto-container">
          <div className="row clearfix">
            <div className="col-lg-10 mx-auto">
              <div className="contact-form p-5 shadow-lg rounded bg-white">
                <div className="sec-title text-center mb-4">
                  <div className="sec-title_title">Become Union Club Member</div>
                  <h3>Create Your Account And Get Started</h3>
                </div>

                 <form onSubmit={handleSubmit} encType="multipart/form-data">
                  <div className="row clearfix">
                    {/* ✅ Member Category Dropdown */}
                    <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                      <select
                        name="memberCategory"
                        value={formData.memberCategory}
                        onChange={handleChange}
                        className="form-control"
                      >
                        <option value="">Select Member Category</option>
                        {categories.map((cat) => (
                          <option key={cat._id} value={cat._id}>
                            {cat.categoryName}
                          </option>
                        ))}
                      </select>
                      {errors.memberCategory && (
                        <small className="text-danger">{errors.memberCategory}</small>
                      )}
                    </div>

                    {/* ✅ Membership Plan Dropdown (Auto filtered) */}
                    <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                      <select
                        name="membershipPlan"
                        value={formData.membershipPlan}
                        onChange={handleChange}
                        className="form-control"
                      >
                        <option value="">Select Membership Plan</option>
                        {plans.map((plan) => (
                          <option key={plan._id} value={plan._id}>
                            {plan.name} ({plan.value} ₹)
                          </option>
                        ))}
                      </select>
                      {errors.membershipPlan && (
                        <small className="text-danger">{errors.membershipPlan}</small>
                      )}
                    </div>

                    {/* Existing fields */}
                     <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                      <input
                        type="text"
                        name="firstname"
                        placeholder="First Name"
                        value={formData.firstname}
                        onChange={handleChange}
                        className="form-control"
                      />
                      {errors.firstname && (
                        <small className="text-danger">{errors.firstname}</small>
                      )}
                    </div>

                    {/* Last Name */}
                    <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                      <input
                        type="text"
                        name="lastname"
                        placeholder="Last Name"
                        value={formData.lastname}
                        onChange={handleChange}
                        className="form-control"
                      />
                      {errors.lastname && (
                        <small className="text-danger">{errors.lastname}</small>
                      )}
                    </div>

                    {/* Email */}
                    <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                      <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        className="form-control"
                      />
                      {errors.email && (
                        <small className="text-danger">{errors.email}</small>
                      )}
                    </div>

                    {/* Phone */}
                    <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                      <input
                        type="text"
                        name="phone"
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={handleChange}
                        className="form-control"
                      />
                      {errors.phone && (
                        <small className="text-danger">{errors.phone}</small>
                      )}
                    </div>

                    {/* DOB */}
                    <div className="col-lg-4 col-md-6 col-sm-12 form-group">
                      <input
                        type="date"
                        name="dob"
                        value={formData.dob}
                        onChange={handleChange}
                        className="form-control"
                      />
                      {errors.dob && <small className="text-danger">{errors.dob}</small>}
                    </div>

                    {/* Gender */}
                    <div className="col-lg-4 col-md-6 col-sm-12 form-group">
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        className="form-control"
                      >
                        <option value="">Select Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                      {errors.gender && (
                        <small className="text-danger">{errors.gender}</small>
                      )}
                    </div>

                     {/* Blood Group */}
                     <div className="col-lg-4 form-group">
                      <select
                        name="blood_group"
                        value={formData.blood_group}
                        onChange={handleChange}
                        className="form-control"
                      >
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
                      {errors.blood_group && (
                        <small className="text-danger">{errors.blood_group}</small>
                      )}
                    </div>


                    {/* Qualification */}
                    <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                      <input
                        type="text"
                        name="qualification"
                        placeholder="Qualification"
                        value={formData.qualification}
                        onChange={handleChange}
                        className="form-control"
                      />
                      {errors.qualification && (
                        <small className="text-danger">{errors.qualification}</small>
                      )}
                    </div>

                    {/* Occupation */}
                    <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                      <input
                        type="text"
                        name="occupation"
                        placeholder="Occupation"
                        value={formData.occupation}
                        onChange={handleChange}
                        className="form-control"
                      />
                      {errors.occupation && (
                        <small className="text-danger">{errors.occupation}</small>
                      )}
                    </div>

                    {/* Designation */}
                    <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                      <input
                        type="text"
                        name="designation"
                        placeholder="Designation"
                        value={formData.designation}
                        onChange={handleChange}
                        className="form-control"
                      />
                      {errors.designation && (
                        <small className="text-danger">{errors.designation}</small>
                      )}
                    </div>

                    {/* Member Image */}
                    <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                      <label className="fw-bold">Upload Member Image</label>
                      <input
                        type="file"
                        name="member_image"
                        accept="image/*"
                        onChange={handleChange}
                        className="form-control"
                      />
                      {errors.member_image && (
                        <small className="text-danger">{errors.member_image}</small>
                      )}
                    </div>

                    {/* Club Address */}
                    <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                      <textarea
                        name="club_address"
                        placeholder="Name & Address of the Club"
                        value={formData.club_address}
                        onChange={handleChange}
                        className="form-control"
                        rows="2"
                      ></textarea>
                      {errors.club_address && (
                        <small className="text-danger">{errors.club_address}</small>
                      )}
                    </div>

                    {/* Employer Address */}
                    <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                      <textarea
                        name="employer_address"
                        placeholder="Name & Address of the Employer"
                        value={formData.employer_address}
                        onChange={handleChange}
                        className="form-control"
                        rows="2"
                      ></textarea>
                      {errors.employer_address && (
                        <small className="text-danger">{errors.employer_address}</small>
                      )}
                    </div>

                    {/* Member of Club */}
                    <div className="col-lg-12 col-md-12 col-sm-12 form-group">
                      <label className="fw-bold d-block">
                        Are you a member of any club?
                      </label>
                      <div className="d-flex gap-3">
                        <label>
                          <input
                            type="radio"
                            name="is_member"
                            value="yes"
                            checked={formData.is_member === "yes"}
                            onChange={handleChange}
                          />{" "}
                          Yes
                        </label>
                        <label>
                          <input
                            type="radio"
                            name="is_member"
                            value="no"
                            checked={formData.is_member === "no"}
                            onChange={handleChange}
                          />{" "}
                          No
                        </label>
                      </div>
                      {errors.is_member && (
                        <small className="text-danger">{errors.is_member}</small>
                      )}
                    </div>

                    {/* Disqualified */}
                    <div className="col-lg-12 col-md-12 col-sm-12 form-group">
                      <label className="fw-bold d-block">
                        Have you ever been Disqualified / Suspended by any club?
                      </label>
                      <div className="d-flex gap-3">
                        <label>
                          <input
                            type="radio"
                            name="is_disqualified"
                            value="yes"
                            checked={formData.is_disqualified === "yes"}
                            onChange={handleChange}
                          />{" "}
                          Yes
                        </label>
                        <label>
                          <input
                            type="radio"
                            name="is_disqualified"
                            value="no"
                            checked={formData.is_disqualified === "no"}
                            onChange={handleChange}
                          />{" "}
                          No
                        </label>
                      </div>
                      {errors.is_disqualified && (
                        <small className="text-danger">{errors.is_disqualified}</small>
                      )}
                    </div>
                    {/* Username */}
                    <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                      <input
                        type="text"
                        name="username"
                        placeholder="Username"
                        value={formData.username}
                        onChange={handleChange}
                        className="form-control"
                      />
                      {errors.username && (
                        <small className="text-danger">{errors.username}</small>
                      )}
                    </div>

                    {/* Password */}
                    <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                      <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        className="form-control"
                      />
                      {errors.password && (
                        <small className="text-danger">{errors.password}</small>
                      )}
                    </div>
                  </div>

                  <div className="col-lg-12 col-md-12 col-sm-12 form-group text-center mt-4">
                    <button type="submit" className="btn-style-one theme-btn">
                      <div className="btn-wrap">
                        <span className="text-one">Register</span>
                        <span className="text-two">Register</span>
                      </div>
                    </button>
                  </div>
                </form>

              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Register;
