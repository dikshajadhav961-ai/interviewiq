import axios from "axios";
import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react"; // npm install lucide-react
import "./Registration.css";

export default function Signup() {
  const [user, setUser] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. Empty Fields Check
    if (!user.username || !user.email || !user.password || !user.confirmPassword) {
      alert("Please fill all fields ❌");
      return;
    }

    // 2. Name Validation (Only characters, no numbers)
    const nameRegex = /^[A-Za-z\s]+$/;
    if (!nameRegex.test(user.username)) {
      alert("Username should only contain characters (No numbers allowed) ❌");
      return;
    }

    // 3. Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(user.email)) {
      alert("Please enter a valid email address ❌");
      return;
    }

    // 4. Password Validation (8 chars & 1 Uppercase)
    const passwordRegex = /^(?=.*[A-Z]).{8,}$/;
    if (!passwordRegex.test(user.password)) {
      alert("Password must be at least 8 characters long and contain 1 Uppercase letter ❌");
      return;
    }

    // 5. Confirm Password Match Check
    if (user.password !== user.confirmPassword) {
      alert("Passwords do not match ❌");
      return;
    }

    const newUser = {
      name: user.username, 
      email: user.email,
      password: user.password,
    };

    try {
      const response = await axios.post("http://localhost:8081/user/add", newUser);
      console.log(response.data);
      alert("Registration successful ✅");
      setUser({ username: "", email: "", password: "", confirmPassword: "" });
    } catch (error) {
      console.error(error);
      alert("Registration failed. Email might already exist! ❌");
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2>Create Account</h2>
        <form onSubmit={handleSubmit} className="register-form">
          
          {/* USERNAME */}
          <input
            type="text"
            name="username"
            value={user.username}
            onChange={handleChange}
            placeholder="Username"
          />

          {/* EMAIL */}
          <input
            type="email"
            name="email"
            value={user.email}
            onChange={handleChange}
            placeholder="Email"
          />

          {/* PASSWORD WITH EYE ICON */}
          <div className="password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={user.password}
              onChange={handleChange}
              placeholder="Password"
            />
            <span 
              onClick={() => setShowPassword(!showPassword)}
              style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", cursor: "pointer", color: "#666" }}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </span>
          </div>

          {/* CONFIRM PASSWORD WITH EYE ICON */}
          <div className="password-wrapper">
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              value={user.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm Password"
            />
            <span 
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </span>
          </div>

          <button type="submit">Create Account</button>
        </form>

        <p className="login-link">
          Already have an account? <a href="/Login">Login</a>
        </p>
      </div>
    </div>
  );
}