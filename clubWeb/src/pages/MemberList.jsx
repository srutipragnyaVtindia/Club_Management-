import React from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";

const MemberList = () => {
  // Demo Members Data (replace later with dynamic data from backend or Register form)
  const members = [
    {
      firstName: "Dr. Santimayee Devi",
      lastName: "O&G Spl",
      membershipId: "LM001",
      branch: "89327887327",
      homeDistrict: "Dhenkanal",
    },
    {
      firstName: "Dr. Gopal Krushna",
      lastName: "Tripathy",
      membershipId: "LM002",
      branch: "89327887327",
      homeDistrict: "Angul",
    },
    {
      firstName: "Dr. Smita",
      lastName: "Panda",
      membershipId: "LM003",
      branch: "89327887327",
      homeDistrict: "Khordha",
    },
    {
      firstName: "Dr. Rakesh",
      lastName: "Sahoo",
      membershipId: "LM004",
      branch: "89327887327",
      homeDistrict: "Cuttack",
    },
    {
      firstName: "Dr. Anjali",
      lastName: "Nayak",
      membershipId: "LM005",
      branch: "89327887327",
      homeDistrict: "Puri",
    },
  ];

  return (
    <>
    {/* Page Title */}
      <section
        className="page-title"
        style={{ backgroundImage: "url('assets/images/background/11.jpg')",height: "300px" }}
      >
        <div className="auto-container">
          <div className="d-flex justify-content-between align-items-center flex-wrap">
            <div className="left-box">
              <div className="page-title_big">Member list</div>
              <h2 className="page-title_heading">Member list</h2>
            </div>
            <ul className="bread-crumb clearfix">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>Member list</li>
            </ul>
          </div>
        </div>
      </section>
    <div className="container mt-5">
      <h3 className="mb-4 text-primary fw-bold text-uppercase">
        Union Club Member List
      </h3>

      <div className="table-responsive shadow-lg">
        <table className="table table-bordered table-striped">
          <thead style={{ backgroundColor: "#003d7a", color: "#fff" }}>
            <tr>
              <th>SL. NO.</th>
              <th>NAME</th>
              <th>Membership Id.</th>
              <th>Telephone</th>
              <th>HOME DISTRICT</th>
            </tr>
          </thead>
          <tbody>
            {members.map((member, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{`${member.firstName} ${member.lastName}`}</td>
                <td>{member.membershipId}</td>
                <td>{member.branch}</td>
                <td>{member.homeDistrict}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
    </>
  );
};

export default MemberList;
