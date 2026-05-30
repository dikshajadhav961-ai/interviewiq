import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react"; // Eye icons ke liye
import "./Login.css";

function Login() {
  const [user, setUser] = useState({
    email: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false); // Eye toggle state
  const navigate = useNavigate();

  // ================= HANDLE INPUT =================
  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. Email Format Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(user.email)) {
      alert("Please enter a valid email address ❌");
      return;
    }

    // 2. Password Rule (8 chars & 1 Uppercase)
    const passwordRegex = /^(?=.*[A-Z]).{8,}$/;
    if (!passwordRegex.test(user.password)) {
      alert("Password must be at least 8 characters long and contain 1 Uppercase letter ❌");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:8081/user/login", 
        user
      );

      const data = res.data;

      // Store full user info (Existing Content)
      localStorage.setItem("user", JSON.stringify({
        id: data.id,
        username: data.name, // Java mein 'name' use ho raha hai
        email: data.email,
        role: data.role
      }));

      // --- NEW LOGIC FOR NAVBAR ---
      // These allow App.js to easily find the login status and role
      localStorage.setItem("token", "true"); 
      localStorage.setItem("role", data.role.toLowerCase()); 

      alert("Login successful ✅");

      // Role-based navigation using window.location.href 
      // This ensures the page refreshes so the Navbar sees the new role immediately
      if (data.role.toLowerCase() === "admin") {
        window.location.href = "/AdminDashboard";
      } else {
        window.location.href = "/UserDashboard";
      }

    } catch (error) {
      console.error(error);
      alert("Invalid email or password ❌");
    }
  };

  // ================= UI =================
  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Login to InterviewIQ</h2>

        <form onSubmit={handleSubmit} className="login-form">
          
          {/* EMAIL INPUT */}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={user.email}
            onChange={handleChange}
            required
          />

          {/* PASSWORD INPUT WITH EYE ICON */}
          <div className="password-wrapper" style={{ position: "relative", marginBottom: "20px" }}>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={user.password}
              onChange={handleChange}
              // style={{ width: "85%", paddingRight: "40px" }}
              required
            />
            <span 
              onClick={() => setShowPassword(!showPassword)}
              style={{ 
                position: "absolute", 
                right: "12px", 
                top: "50%", 
                transform: "translateY(-50%)", 
                cursor: "pointer",
                color: "#666" 
              }}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </span>
          </div>

          {/* FORGOT PASSWORD LINK */}
          <div style={{ textAlign: "right", marginBottom: "15px" }}>
            <a 
              href="/ForgotPassword" 
              style={{ fontSize: "12px", color: "#007bff", textDecoration: "none" }}
            >
              Forgot Password?
            </a>
          </div>

          <button type="submit" className="login-btn">Login</button>

        </form>

        <p className="register-link">
          Don't have an account? <a href="/Registration">Register</a>
        </p>
      </div>
    </div>
  );
}

export default Login;