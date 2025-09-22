import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './otpVerificationStyle.css';

export default function OTPVerification() {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [timer, setTimer] = useState(60); // 60 seconds countdown
  const [canResend, setCanResend] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get email from location state
  useEffect(() => {
    if (location.state && location.state.email) {
      setEmail(location.state.email);
    } else {
      // If no email in state, redirect back to forget password
      navigate('/forgot-password');
    }
  }, [location.state, navigate]);
  
  // Countdown timer for resend button
  useEffect(() => {
    let interval;
    
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
    } else {
      setCanResend(true);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timer]);
  
  const handleOtpChange = (index, value) => {
    // Only allow numbers
    if (value && !/^\d+$/.test(value)) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    
    // Auto-focus to next input if current input is filled
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-input-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };
  
  const handleKeyDown = (index, e) => {
    // Move to previous input on backspace if current input is empty
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-input-${index - 1}`);
      if (prevInput) {
        prevInput.focus();
      }
    }
  };
  
  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text/plain').trim();
    
    if (/^\d{6}$/.test(pastedData)) {
      const newOtp = pastedData.split('');
      setOtp(newOtp);
      
      const lastInput = document.getElementById('otp-input-5');
      if (lastInput) lastInput.focus();
    }
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    const otpValue = otp.join('');
    
    if (otpValue.length !== 6) {
      alert('Please enter the complete 6-digit verification code');
      return;
    }
    
    setIsSubmitting(true);
    
    console.log(`Verifying OTP ${otpValue} for email ${email}`);
    
    setTimeout(() => {
      setIsSubmitting(false);
      
      if (otpValue === '123456') {
        alert('OTP verified successfully!');
        // Navigate to reset password page
        navigate('/reset-password', { state: { email } });
      } else {
        alert('Invalid verification code. Please try again.');
      }
    }, 1500);
  };
  
  // Handle resend OTP
  const handleResend = () => {
    setIsResending(true);
    
    // In a real app, you would request a new OTP from your API
    console.log(`Resending OTP to ${email}`);
    
    // Simulate API call
    setTimeout(() => {
      setIsResending(false);
      setTimer(60);
      setCanResend(false);
      alert('A new verification code has been sent to your email.');
    }, 1500);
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
          {isSubmitting ? 'Verifying...' : 'Verify'}
        </button>
      </form>
      
      <div className="resend-section">
        <p>Didn't receive the code?</p>
        <button 
          onClick={handleResend} 
          disabled={!canResend || isResending}
          className="resend-btn"
        >
          {isResending ? 'Sending...' : canResend ? 'Resend Code' : `Resend in ${timer}s`}
        </button>
      </div>
      
      <div className="back-to-login">
        <span onClick={() => navigate('/login')}>Back to Login</span>
      </div>
    </div>
  );
}
