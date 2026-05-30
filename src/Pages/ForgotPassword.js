import axios from "axios";
import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react"; 
import "./ForgotPassword.css";

export default function Forgot() {
  const [user, setUser] = useState({
    email: "",
    newPassword: "",
    confirmPassword: "",
    otp: ""
  });

  const [otpSent, setOtpSent] = useState(false);
  const [verified, setVerified] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  // ================= 1. SEND OTP VALIDATION =================
  const sendOtp = async () => {
    // Check if email is empty
    if (!user.email) {
      alert("Please enter your email address ❌");
      return;
    }

    // Check if email format is valid
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(user.email)) {
      alert("Please enter a valid email format (e.g. name@mail.com) ❌");
      return;
    }

    try {
      await axios.post("http://localhost:8081/user/sendotp", { email: user.email });
      alert("OTP sent to your email ✅");
      setOtpSent(true);
    } catch (err) {
      alert("Email not found or Server Error ❌");
    }
  };

  // ================= 2. VERIFY OTP VALIDATION =================
  const verifyOtp = async () => {
    if (!user.otp) {
      alert("Please enter the 6-digit OTP ❌");
      return;
    }

    try {
      await axios.post("http://localhost:8081/user/verify-otp", {
        email: user.email,
        otp: user.otp
      });
      alert("OTP verified successfully ✅");
      setVerified(true);
    } catch (err) {
      alert("Invalid or Expired OTP ❌");
    }
  };

  // ================= 3. RESET PASSWORD VALIDATIONS =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Mandatory Field Check
    if (!user.newPassword || !user.confirmPassword) {
      alert("Please fill both password fields ❌");
      return;
    }

    // Password Strength Check (8 chars + 1 Uppercase)
    const passwordRegex = /^(?=.*[A-Z]).{8,}$/;
    if (!passwordRegex.test(user.newPassword)) {
      alert("Password Policy: Minimum 8 characters and at least 1 Uppercase letter (A-Z) ❌");
      return;
    }

    // Password Match Check
    if (user.newPassword !== user.confirmPassword) {
      alert("New Password and Confirm Password do not match ❌");
      return;
    }

    try {
      await axios.post("http://localhost:8081/user/reset-password", {
        email: user.email,
        newPassword: user.newPassword
      });
      alert("Password Reset Successfully! Logging you in... ✅");
      window.location.href = "/Login"; 
    } catch (error) {
      alert("Something went wrong. Please try again ❌");
    }
  };

  return (
    <div className="forgot-container">
      <div className="forgot-card">
        <h2>Reset Password</h2>
        <form onSubmit={handleSubmit} className="forgot-form">
          
          {/* Email Input */}
          <div className="input-group">
            <input
              type="email"
              name="email"
              value={user.email}
              onChange={handleChange}
              placeholder="Enter Registered Email"
              disabled={otpSent} 
            />
          </div>

          {!otpSent && (
            <button type="button" className="action-btn" onClick={sendOtp}>
              Send OTP
            </button>
          )}

          {/* OTP Section */}
          {otpSent && !verified && (
            <div className="otp-section">
              <input
                type="text"
                name="otp"
                value={user.otp}
                onChange={handleChange}
                placeholder="Enter 6-Digit OTP"
                maxLength="6"
              />
              <button type="button" className="action-btn" onClick={verifyOtp}>
                Verify OTP
              </button>
            </div>
          )}

          {/* New Password Section */}
          {verified && (
            <div className="password-section">
              <div className="password-wrapper" style={{ position: "relative", marginBottom: "15px" }}>
                <input
                  type={showPassword ? "text" : "password"}
                  name="newPassword"
                  value={user.newPassword}
                  onChange={handleChange}
                  placeholder="Create New Password"
                  style={{ width: "100%", paddingRight: "40px", boxSizing: "border-box" }}
                />
                <span onClick={() => setShowPassword(!showPassword)} style={eyeStyle}>
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </span>
              </div>

              <div className="password-wrapper" style={{ position: "relative", marginBottom: "15px" }}>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={user.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm New Password"
                  style={{ width: "100%", paddingRight: "40px", boxSizing: "border-box" }}
                />
                <span onClick={() => setShowConfirmPassword(!showConfirmPassword)} style={eyeStyle}>
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </span>
              </div>

              <button type="submit" className="submit-btn">Reset Password</button>
            </div>
          )}
        </form>

        <p className="login-link">
          Remember password? <a href="/Login">Go Back</a>
        </p>
      </div>
    </div>
  );
}

// Inline style helper for the eye icon
const eyeStyle = {
  position: "absolute",
  right: "12px",
  top: "50%",
  transform: "translateY(-50%)",
  cursor: "pointer",
  color: "#666",
  display: "flex",
  alignItems: "center"
};