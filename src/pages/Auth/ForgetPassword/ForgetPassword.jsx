import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './forgetPasswordStyle.css';

export default function ForgetPassword() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      console.log('Password reset requested for:', email);
      // In a real app, you would send a request to your API here
      setIsSubmitted(true);
      
      // Simulate API call delay
      setTimeout(() => {
        // Navigate to OTP verification page with email as state
        navigate('/verify-otp', { state: { email } });
      }, 1500);
    } else {
      alert('Please enter your email address');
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
          <p>Enter your email address and we'll send you a verification code to reset your password.</p>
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
