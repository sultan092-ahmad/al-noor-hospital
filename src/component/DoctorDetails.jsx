import { useState } from "react";

function DoctorDetails() {
  

  const doctors = [
    {
      name: "Dr. Sarah Johnson",
      department: "Cardiologist",
      experience: "10 Years",
      qualification: "MBBS, MD",
      timing: "10 AM - 5 PM",
      fees: "₹500"
    },
    {
      name: "Dr. Emily Smith",
      department: "Neurologist",
      experience: "8 Years",
      qualification: "MBBS, DM",
      timing: "11 AM - 4 PM",
      fees: "₹700"
    },
    {
      name: "Dr. Alex Brown",
      department: "Orthopedic",
      experience: "12 Years",
      qualification: "MBBS, MS",
      timing: "9 AM - 3 PM",
      fees: "₹600"
    }
  ];

  return (
    <section className="details">

      <h2> Doctor Details </h2>

      <div className="doctor-container">

        {doctors.map((doctor, index) => (

          <div className="details-card" key={index}>

            <h3>{doctor.name}</h3>

            <p><b>Department:</b> {doctor.department}</p>

            <p><b>Qualification:</b> {doctor.qualification}</p>

            <p><b>Experience:</b> {doctor.experience}</p>

            <p><b>Timing:</b> {doctor.timing}</p>

            <p><b>Fees:</b> {doctor.fees}</p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default DoctorDetails;