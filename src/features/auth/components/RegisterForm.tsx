import React, { useState, useRef, useEffect } from "react";
import { Input } from "../../../components/ui/input";
import { Button } from "../../../components/ui/button";
import {
  validateFirstName,
  validateLastName,
  validatePhone,
  validatePassword,
  validateAgreement,
} from "../utils/loginvalidation";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const RegisterForm: React.FC = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agree, setAgree] = useState(false);
  const [firstNameError, setFirstNameError] = useState("");
  const [lastNameError, setLastNameError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [agreeError, setAgreeError] = useState("");

  // Debounce refs
  const firstNameTimeout = useRef<NodeJS.Timeout | null>(null);
  const lastNameTimeout = useRef<NodeJS.Timeout | null>(null);
  const phoneTimeout = useRef<NodeJS.Timeout | null>(null);
  const passwordTimeout = useRef<NodeJS.Timeout | null>(null);

  // Responsive font size for heading and button
  const isMobile = typeof window !== "undefined" && window.innerWidth < 500;
  const headingFontSize = isMobile ? 24 : 32;
  const buttonFontSize = isMobile ? 16 : 18;

  // Debounced validation for each field
  useEffect(() => {
    if (firstNameTimeout.current) clearTimeout(firstNameTimeout.current);
    firstNameTimeout.current = setTimeout(() => {
      if (firstName && !validateFirstName(firstName)) {
        setFirstNameError("First name must be at least 2 letters.");
      } else {
        setFirstNameError("");
      }
    }, 3000);
    return () => {
      if (firstNameTimeout.current) clearTimeout(firstNameTimeout.current);
    };
  }, [firstName]);

  useEffect(() => {
    if (lastNameTimeout.current) clearTimeout(lastNameTimeout.current);
    lastNameTimeout.current = setTimeout(() => {
      if (lastName && !validateLastName(lastName)) {
        setLastNameError("Last name must be at least 2 letters.");
      } else {
        setLastNameError("");
      }
    }, 3000);
    return () => {
      if (lastNameTimeout.current) clearTimeout(lastNameTimeout.current);
    };
  }, [lastName]);

  useEffect(() => {
    if (phoneTimeout.current) clearTimeout(phoneTimeout.current);
    phoneTimeout.current = setTimeout(() => {
      if (phone && !validatePhone(phone)) {
        setPhoneError("Phone number must be 10 digits.");
      } else {
        setPhoneError("");
      }
    }, 3000);
    return () => {
      if (phoneTimeout.current) clearTimeout(phoneTimeout.current);
    };
  }, [phone]);

  useEffect(() => {
    if (passwordTimeout.current) clearTimeout(passwordTimeout.current);
    passwordTimeout.current = setTimeout(() => {
      if (password && !validatePassword(password)) {
        setPasswordError("Password must be at least 6 characters.");
      } else {
        setPasswordError("");
      }
    }, 3000);
    return () => {
      if (passwordTimeout.current) clearTimeout(passwordTimeout.current);
    };
  }, [password]);

  useEffect(() => {
    if (agree && !validateAgreement(agree)) {
      setAgreeError("You must agree to the Terms & Conditions.");
    } else {
      setAgreeError("");
    }
  }, [agree]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let valid = true;
    if (!validateFirstName(firstName)) {
      setFirstNameError("First name must be at least 2 letters.");
      valid = false;
    }
    if (!validateLastName(lastName)) {
      setLastNameError("Last name must be at least 2 letters.");
      valid = false;
    }
    if (!validatePhone(phone)) {
      setPhoneError("Phone number must be 10 digits.");
      valid = false;
    }
    if (!validatePassword(password)) {
      setPasswordError("Password must be at least 6 characters.");
      valid = false;
    }
    if (!validateAgreement(agree)) {
      setAgreeError("You must agree to the Terms & Conditions.");
      valid = false;
    }
    if (!valid) return;
    alert(`Registering: ${firstName} ${lastName}, ${phone}`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl  bg-white rounded-xl shadow-lg p-8"
      >
        <div style={{ marginBottom: 16 }}>
          <a
            href="/"
            style={{ color: "#222", fontSize: 13, textDecoration: "none" }}
          >
            {"<"} Back to login
          </a>
        </div>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <span
            style={{
              fontWeight: 700,
              fontSize: headingFontSize,
              lineHeight: 1.1,
              display: "block",
              wordBreak: "break-word",
            }}
          >
            Create an account
          </span>
        </div>
        <div style={{ marginBottom: 14 }}>
          <Input
            type="text"
            placeholder="First name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            style={{ width: "100%" }}
          />
          {firstNameError && (
            <div style={{ color: "red", fontSize: 14, marginTop: 4 }}>
              {firstNameError}
            </div>
          )}
        </div>
        <div style={{ marginBottom: 14 }}>
          <Input
            type="text"
            placeholder="Last name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            style={{ width: "100%" }}
          />
          {lastNameError && (
            <div style={{ color: "red", fontSize: 14, marginTop: 4 }}>
              {lastNameError}
            </div>
          )}
        </div>
        <div style={{ marginBottom: 14 }}>
          <label
            style={{
              fontWeight: 500,
              fontSize: 15,
              marginBottom: 4,
              display: "block",
            }}
          >
            Phone Number
          </label>
          <Input
            type="text"
            placeholder="Phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            style={{ width: "100%" }}
          />
          {phoneError && (
            <div style={{ color: "red", fontSize: 14, marginTop: 4 }}>
              {phoneError}
            </div>
          )}
        </div>
        <div style={{ marginBottom: 14 }}>
          <label
            style={{
              fontWeight: 500,
              fontSize: 15,
              marginBottom: 4,
              display: "block",
            }}
          >
            Password
          </label>

          <div style={{ position: "relative" }}>
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ paddingRight: 36, width: "100%" }}
            />
            <span
              onClick={() => setShowPassword((s) => !s)}
              style={{
                position: "absolute",
                right: 10,
                top: "50%",
                transform: "translateY(-50%)",
                fontSize: 20,
                color: "#666",
                cursor: "pointer",
              }}
              title={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {passwordError && (
            <div style={{ color: "red", fontSize: 14, marginTop: 4 }}>
              {passwordError}
            </div>
          )}
        </div>
        <div style={{ marginBottom: 18, display: "flex", alignItems: "center" }}>
          <input
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
            style={{ marginRight: 8 }}
          />
          <span style={{ fontSize: 14 }}>
            I Agree To The{" "}
            <a href="#" style={{ color: "#0056d6", textDecoration: "none" }}>
              Terms & Conditions
            </a>
          </span>
        </div>
        {agreeError && (
          <div
            style={{
              color: "red",
              fontSize: 14,
              marginTop: -10,
              marginBottom: 10,
            }}
          >
            {agreeError}
          </div>
        )}
        <Button
          type="submit"
          style={{
            width: "100%",
            background: "#003399",  
            color: "#fff",
            fontWeight: 600,
            fontSize: buttonFontSize,
            borderRadius: 8,
            margin: "18px 0 8px 0",
            padding: "12px 0",
            cursor: "pointer",
          }}
        >
          Create account
        </Button>
        <div
          style={{
            textAlign: "center",
            marginTop: 16,
            color: "#888",
            fontSize: 16,
          }}
        >
          <Button
            type="button"
            onClick={() => alert("Google Sign-in clicked")}
            style={{
              width: "100%",
              backgroundColor: "#e8f0fe", // Light blue
              color: "#3c4043", // Text color
              fontWeight: 500,
              fontSize: 16,
              borderRadius: 8,
              padding: "10px 0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              marginTop: 10,
              cursor: "pointer",
            }}
          >
            <img
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
              alt="Google logo"
              style={{ width: 20, height: 20 }}
            />
            Continue with Google
          </Button>
          Already Have An Account ?{" "}
          <a
            href="/"
            style={{ color: "#0056d6", fontWeight: 600, textDecoration: "none" }}
          >
            Log In
          </a>
        </div>
      </form>
    </div>
  );
};

export default RegisterForm;
