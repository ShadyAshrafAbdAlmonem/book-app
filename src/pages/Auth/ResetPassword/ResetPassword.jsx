import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './resetPasswordStyle.css';

export default function ResetPassword() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({
    password: '',
    confirmPassword: '',
    match: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [passwordCriteria, setPasswordCriteria] = useState({
    length: false,
    lowercase: false,
    uppercase: false,
    number: false,
    symbol: false
  });
  
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get email from location state
  const [email, setEmail] = useState('');
  
  useEffect(() => {
    if (location.state && location.state.email) {
      setEmail(location.state.email);
    } else {
      // If no email in state, redirect back to forget password
      navigate('/forgot-password');
    }
  }, [location.state, navigate]);
  
  // Check password strength and criteria
  useEffect(() => {
    const criteria = {
      length: password.length >= 8,
      lowercase: /[a-z]/.test(password),
      uppercase: /[A-Z]/.test(password),
      number: /[0-9]/.test(password),
      symbol: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)
    };
    
    setPasswordCriteria(criteria);
    
    // Calculate password strength (0-5)
    const strength = Object.values(criteria).filter(Boolean).length;
    setPasswordStrength(strength);
    
    // Clear password error when it meets criteria
    if (strength === 5) {
      setErrors(prev => ({ ...prev, password: '' }));
    }
  }, [password]);
  
  // Validate passwords match
  useEffect(() => {
    if (confirmPassword && password !== confirmPassword) {
      setErrors(prev => ({ ...prev, match: 'Passwords do not match' }));
    } else {
      setErrors(prev => ({ ...prev, match: '' }));
    }
  }, [password, confirmPassword]);
  
  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate password
    if (passwordStrength < 5) {
      setErrors(prev => ({ ...prev, password: 'Password does not meet all requirements' }));
      return;
    }
    
    // Validate passwords match
    if (password !== confirmPassword) {
      setErrors(prev => ({ ...prev, match: 'Passwords do not match' }));
      return;
    }
    
    setIsSubmitting(true);
    
    // In a real app, you would send the new password to your API
    console.log(`Resetting password for ${email}`);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // After showing success message, redirect to login
      setTimeout(() => {
        navigate('/login');
      }, 3000);
    }, 1500);
  };
  
  // Get password strength text and color
  const getPasswordStrengthInfo = () => {
    switch (passwordStrength) {
      case 0:
        return { text: 'Very Weak', color: '#ff4d4d' };
      case 1:
        return { text: 'Weak', color: '#ffa64d' };
      case 2:
        return { text: 'Fair', color: '#ffff4d' };
      case 3:
        return { text: 'Good', color: '#4dff4d' };
      case 4:
        return { text: 'Strong', color: '#4dffff' };
      case 5:
        return { text: 'Very Strong', color: '#4d4dff' };
      default:
        return { text: '', color: '#ffffff' };
    }
  };
  
  const strengthInfo = getPasswordStrengthInfo();
  
  return (
    <div className="reset-password-container">
      <h1>Reset Password</h1>
      
      {isSubmitted ? (
        <div className="success-message">
          <div className="success-icon">✓</div>
          <h2>Password Reset Successful</h2>
          <p>Your password has been updated successfully.</p>
          <p>Redirecting to login page...</p>
        </div>
      ) : (
        <>
          <p>Create a new password for your account</p>
          <p className="email-display">{email}</p>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="password">New Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={errors.password ? 'error' : ''}
                required
              />
              {errors.password && <div className="error-message">{errors.password}</div>}
              
              {/* Password strength indicator */}
              {password && (
                <div className="password-strength">
                  <div className="strength-bar">
                    <div 
                      className="strength-fill" 
                      style={{ 
                        width: `${(passwordStrength / 5) * 100}%`,
                        backgroundColor: strengthInfo.color
                      }}
                    ></div>
                  </div>
                  <div className="strength-text" style={{ color: strengthInfo.color }}>
                    {strengthInfo.text}
                  </div>
                </div>
              )}
              
              {/* Password requirements */}
              <div className="password-requirements">
                <p>Password must contain:</p>
                <ul>
                  <li className={passwordCriteria.length ? 'met' : ''}>
                    At least 8 characters
                  </li>
                  <li className={passwordCriteria.lowercase ? 'met' : ''}>
                    At least 1 lowercase letter
                  </li>
                  <li className={passwordCriteria.uppercase ? 'met' : ''}>
                    At least 1 uppercase letter
                  </li>
                  <li className={passwordCriteria.number ? 'met' : ''}>
                    At least 1 number
                  </li>
                  <li className={passwordCriteria.symbol ? 'met' : ''}>
                    At least 1 special character
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                type="password"
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className={errors.match ? 'error' : ''}
                required
              />
              {errors.match && <div className="error-message">{errors.match}</div>}
            </div>
            
            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Resetting Password...' : 'Reset Password'}
            </button>
          </form>
          
          <div className="back-to-login">
            <span onClick={() => navigate('/login')}>Back to Login</span>
          </div>
        </>
      )}
    </div>
  );
}
