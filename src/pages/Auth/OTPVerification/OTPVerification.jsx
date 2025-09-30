import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./otpVerificationStyle.css";

export default function OTPVerification() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [serverOtp, setServerOtp] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  // ✅ get email from navigation state
  useEffect(() => {
    if (location.state && location.state.email) {
      setEmail(location.state.email);
    } else {
      navigate("/forgot-password");
    }
  }, [location.state, navigate]);

  // ✅ simulate fetching OTP when page loads
  useEffect(() => {
    const fetchOtp = async () => {
      await new Promise((resolve) => setTimeout(resolve, 500)); // fake delay
      const fakeOtp = "123456";
      setServerOtp(fakeOtp);
      console.log("Fetched OTP:", fakeOtp);
    };

    fetchOtp();
  }, []);

  // ✅ countdown timer
  useEffect(() => {
    let interval;
    if (timer > 0) {
      interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    } else {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleOtpChange = (index, value) => {
    if (value && !/^\d+$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-input-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-input-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text/plain").trim();
    if (/^\d{6}$/.test(pastedData)) {
      setOtp(pastedData.split(""));
      const lastInput = document.getElementById("otp-input-5");
      if (lastInput) lastInput.focus();
    }
  };

  // ✅ verify OTP without API
  const handleSubmit = async (e) => {
    e.preventDefault();
    const otpValue = otp.join("");

    if (otpValue.length !== 6) {
      alert("Please enter the complete 6-digit verification code");
      return;
    }

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 500)); // fake delay

    if (otpValue === serverOtp) {
      alert("OTP verified successfully!");
      navigate("/reset-password", { state: { email } });
    } else {
      alert("Invalid verification code. Please try again.");
    }

    setIsSubmitting(false);
  };

  // ✅ resend OTP without API
  const handleResend = async () => {
    setIsResending(true);
    await new Promise((resolve) => setTimeout(resolve, 500)); // fake delay

    const fakeOtp = "654321";
    setServerOtp(fakeOtp);
    console.log("New OTP:", fakeOtp);

    setTimer(60);
    setCanResend(false);
    alert("A new verification code has been sent to your email.");

    setIsResending(false);
  };

  return (
    <div className="otp-container">
      <h1>Verify Your Email</h1>
      <p>We've sent a 6-digit verification code to</p>
      <p className="email-display">{email}</p>

      <form onSubmit={handleSubmit}>
        <div className="otp-inputs" onPaste={handlePaste}>
          {otp.map((digit, index) => (
            <input
              key={index}
              id={`otp-input-${index}`}
              type="text"
              maxLength="1"
              value={digit}
              onChange={(e) => handleOtpChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="otp-input"
            />
          ))}
        </div>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Verifying..." : "Verify"}
        </button>
      </form>

      <div className="resend-section">
        <p>Didn't receive the code?</p>
        <button
          onClick={handleResend}
          disabled={!canResend || isResending}
          className="resend-btn"
        >
          {isResending
            ? "Sending..."
            : canResend
            ? "Resend Code"
            : `Resend in ${timer}s`}
        </button>
      </div>

      <div className="back-to-login">
        <span onClick={() => navigate("/login")}>Back to Login</span>
      </div>
    </div>
  );
}
