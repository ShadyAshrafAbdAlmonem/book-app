import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './forgetPasswordStyle.css';

export default function ForgetPassword() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [triggerSubmit, setTriggerSubmit] = useState(false); 
  const navigate = useNavigate();

  useEffect(() => {
    if (triggerSubmit && email) {
      const sendResetRequest = async () => {
        try {
          console.log("📩 Sending reset request for:", email);

          const response = await axios.post("https://jsonplaceholder.typicode.com/posts", {
            email,
          });

          console.log("✅ Backend response:", response.data);

          setTimeout(() => {
            navigate("/verify-otp", { state: { email } });
          }, 1500);

        } catch (error) {
          console.error("❌ Error sending reset request:", error);
          alert("Failed to send verification code. Try again.");
          setIsSubmitted(false); 
        } finally {
          setTriggerSubmit(false); 
        }
      };

      sendResetRequest();
    }
  }, [triggerSubmit, email, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setTriggerSubmit(true); 
    } else {
      alert("Please enter your email address");
    }
  };

  const handleBackToLogin = () => {
    navigate('/login');
  };

  return (
    <div className="forget-password-container">
      <h1>Reset Password</h1>

      {isSubmitted ? (
        <div className="success-message">
          <p>Sending verification code to {email}...</p>
        </div>
      ) : (
        <>
          <p>
            Enter your email address and we'll send you a verification code to
            reset your password.
          </p>
          <form onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email">Email:</label>
              <input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <button type="submit">Send Verification Code</button>
          </form>

          <div className="back-to-login">
            <span onClick={handleBackToLogin}>Back to Login</span>
          </div>
        </>
      )}
    </div>
  );
}
