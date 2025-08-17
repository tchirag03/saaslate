import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, RecaptchaVerifier, signInWithPhoneNumber } from "../firebaseConfig";


const AuthComp = () => {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Setup Recaptcha
  const setupRecaptcha = () => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(
        auth,
        "recaptcha-container",
        {
          size: "normal",
        }
      );
    }
  };

  // Send OTP
  const sendOtp = async () => {
    try {
      setupRecaptcha();
      const confirmationResult = await signInWithPhoneNumber(
        auth,
        phone,
        window.recaptchaVerifier
      );
      setConfirmation(confirmationResult);
      alert("OTP sent!");
    } catch (error) {
      console.error("Error sending OTP:", error);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center flex-col gap-3"
      style={{ backgroundColor: "#F6EB61" }}
    >
      <div
        id="LoginCard"
        className="bg-white p-8 rounded-lg shadow-xl w-96 transition-all duration-500 hover:scale-105"
      >
        <h2
          className="text-2xl font-bold mb-6 text-center"
          style={{ color: "#6D6D6D" }}
        >
          Login / Sign Up
        </h2>
        <input
          type="text"
          className="w-full px-3 py-2 border rounded-lg focus:outline-none"
          placeholder="Enter your Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <button
          onClick={sendOtp}
          className="w-full mt-4 bg-yellow-400 text-gray-700 py-2 rounded-lg hover:scale-105 transition-all duration-300"
        >
          Send OTP
        </button>
        <div id="recaptcha-container"></div>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </div>
    </div>
  );
};

export default AuthComp;
