import React, { useState } from "react";
import OTPInputBox from "./OTPInputBox";
import "../../styles/forgotpasssword.css";



const ForgotPasswordForm: React.FC = () => {
  const [showOTPBox, setShowOTPBox] = useState(false);
  const [email, setEmail] = useState("");

  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault();
    setShowOTPBox(true);
  };

  return (
    <div className="forgot-card">
      <h2 className="forgot-title">Forgot Password</h2>
      <form onSubmit={handleSendOTP} className="forgot-form">
        <input
          type="email"
          placeholder="Enter your email"
          className="forgot-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit" className="forgot-btn">
          Send OTP
        </button>
      </form>

      {showOTPBox && <OTPInputBox />}
    </div>
  );
};

export default ForgotPasswordForm;
