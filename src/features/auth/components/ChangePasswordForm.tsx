import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../../styles/changePassword.css";
import { handleChangePassword } from "../../../utils/changepasswordHandler";
import SuccessModal from "../../../components/common/SuccessModal";

const ChangePasswordForm = () => {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const { error, success } = handleChangePassword({
      oldPassword,
      newPassword,
      confirmPassword,
    });

    if (!success) {
      setError(error);
      clearFields();
      return;
    }

    setError("");
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      navigate("/");
    }, 2000);
  };

  const clearFields = () => {
    setOldPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  return (
    <div className="change-password-card">
      <form onSubmit={handleSubmit} className="change-password-form">
        {/* Current Password */}
        <div className="input-with-link">
          <input
            type="password"
            placeholder="Current Password"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
            required
            className="password-input"
          />
          <div className="forgot-link-container">
            <button
              type="button"
              onClick={() => navigate("/forgot_password")}
              className="forgot-link"
            >
              Forgot Password?
            </button>
          </div>
        </div>

        {/* New Password */}
        <input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          maxLength={8}
          required
          className="password-input"
        />

        {/* Confirm Password */}
        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          maxLength={8}
          required
          className="password-input"
        />

        {/* Error Display */}
        {error && <p className="text-red-600 text-sm">{error}</p>}

        {/* Submit Button */}
        <button type="submit" className="save-btn">
          Save
        </button>
      </form>

      {/* Success Modal */}
      {showSuccess && (
        <SuccessModal
          message="Your password has been changed successfully!"
          onClose={() => {
            setShowSuccess(false);
            navigate("/");
          }}
        />
      )}
    </div>
  );
};

export default ChangePasswordForm;
