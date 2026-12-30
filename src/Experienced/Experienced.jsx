import React, { useState } from "react";
import "./Experienced.css";

function Experienced({ onAdd }) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    skills: "",
    location: "",
    preferredLocation: "",
    experience: "",
    currentCompany: "",
    previousCompany: "",
    currentDesignation: "",
    previousDesignation: "",
    currentCTC: "",
    expectedCTC: ""
  });

  const [resume, setResume] = useState(null);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function validateResume(e) {
    const file = e.target.files[0];

    if (file && file.size > 2 * 1024 * 1024) {
      alert("Resume size must be less than 2 MB");
      e.target.value = "";
      setResume(null);
      return;
    }

    setResume(file || null);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!resume) {
      alert("Please upload your resume");
      return;
    }

    onAdd({
      ...form,
      resumeName: resume.name,
      type: "Experienced"
    });

    alert("Experienced Registration Successful!");

    setForm({
      firstName: "",
      lastName: "",
      email: "",
      mobile: "",
      skills: "",
      location: "",
      preferredLocation: "",
      experience: "",
      currentCompany: "",
      previousCompany: "",
      currentDesignation: "",
      previousDesignation: "",
      currentCTC: "",
      expectedCTC: ""
    });

    setResume(null);
    e.target.reset();
  }

  return (
    <form className="form-box" onSubmit={handleSubmit}>

      <h2>Experienced Registration Form</h2>

      <label>First Name</label>
      <input name="firstName" value={form.firstName}
        onChange={handleChange} required />

      <label>Last Name</label>
      <input name="lastName" value={form.lastName}
        onChange={handleChange} required />

      <label>Email ID</label>
      <input type="email" name="email" value={form.email}
        onChange={handleChange} required />

      <label>Mobile Number</label>
      <input type="tel" name="mobile" value={form.mobile}
        onChange={handleChange} pattern="[0-9]{10}"
        maxLength="10" required />

      <label>Skills</label>
      <input name="skills" value={form.skills}
        onChange={handleChange} required />

      <label>Location</label>
      <input name="location" value={form.location}
        onChange={handleChange} required />

      <label>Preferred Location</label>
      <input name="preferredLocation" value={form.preferredLocation}
        onChange={handleChange} required />

      <label>Resume</label>
      <input type="file" accept=".pdf,.doc,.docx"
        onChange={validateResume} required />

      <label>Total Work Experience (Months)</label>
      <input type="number" name="experience" value={form.experience}
        onChange={handleChange} min="0" required />

      <label>Current Company Name</label>
      <input name="currentCompany" value={form.currentCompany}
        onChange={handleChange} required />

      <label>Previous Company Name</label>
      <input name="previousCompany" value={form.previousCompany}
        onChange={handleChange} required />

      <label>Current Designation</label>
      <input name="currentDesignation" value={form.currentDesignation}
        onChange={handleChange} required />

      <label>Previous Designation</label>
      <input name="previousDesignation" value={form.previousDesignation}
        onChange={handleChange} required />

      <label>Current CTC</label>
      <input type="number" name="currentCTC" value={form.currentCTC}
        onChange={handleChange} required />

      <label>Expected CTC</label>
      <input type="number" name="expectedCTC" value={form.expectedCTC}
        onChange={handleChange} required />

      <button type="submit">Submit Registration</button>

    </form>
  );
}

export default Experienced;