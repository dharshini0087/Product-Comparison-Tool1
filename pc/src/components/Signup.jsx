import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Signup.css";

const Signup = () => {
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    username: "",
    email: "",
    password: ""
  });

  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMessage(data.error || "Signup failed. Please try again.");
      } else {
        alert("Signup Successful!");
        navigate("/login");
      }
    } catch (error) {
      setErrorMessage("Error submitting form. Please try again later.");
    }
  };

  return (
    <div className="form-container">
      <h2>Signup</h2>
      {errorMessage && <p className="error-message">{errorMessage}</p>}
      <form onSubmit={handleSubmit}>
        <label htmlFor="signup-firstname">First Name:</label>
        <input type="text" id="signup-firstname" name="firstname" value={formData.firstname} onChange={handleChange} required />

        <label htmlFor="signup-lastname">Last Name:</label>
        <input type="text" id="signup-lastname" name="lastname" value={formData.lastname} onChange={handleChange} required />

        <label htmlFor="signup-username">Username:</label>
        <input type="text" id="signup-username" name="username" value={formData.username} onChange={handleChange} required />

        <label htmlFor="signup-email">Email:</label>
        <input type="email" id="signup-email" name="email" value={formData.email} onChange={handleChange} required />

        <label htmlFor="signup-password">Password:</label>
        <input type="password" id="signup-password" name="password" value={formData.password} onChange={handleChange} required />

        <button type="submit" className="signup-button">Signup</button>
      </form>
      <p className="switch-link">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
};

export default Signup;
