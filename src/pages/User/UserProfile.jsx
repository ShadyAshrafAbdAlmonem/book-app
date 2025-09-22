import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './userProfileStyle.css';

const UserProfile = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  
  // User data state
  const [userData, setUserData] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    password: '',
    newPassword: '',
    confirmPassword: '',
    profileImage: null,
    previewImage: null
  });

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserData({
      ...userData,
      [name]: value
    });
  };

  // Handle image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUserData({
        ...userData,
        profileImage: file,
        previewImage: URL.createObjectURL(file)
      });
    }
  };

  // Trigger file input click
  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate password change if requested
    if (userData.newPassword) {
      if (userData.newPassword !== userData.confirmPassword) {
        alert("New passwords don't match!");
        return;
      }
      
      if (!userData.password) {
        alert("Please enter your current password to change it!");
        return;
      }
    }
    
    // Here you would typically send the data to your backend
    console.log("Profile updated:", userData);
    alert("Profile updated successfully!");
    
    // Navigate back to home or previous page
    navigate('/home');
  };

  return (
    <div className="user-profile-container">
      <div className="profile-card">
        <h2>User Profile</h2>
        
        <form onSubmit={handleSubmit} className="profile-form">
          {/* Profile Image Section */}
          <div className="profile-image-section">
            <div className="profile-image-container" onClick={triggerFileInput}>
              {userData.previewImage ? (
                <img 
                  src={userData.previewImage} 
                  alt="Profile" 
                  className="profile-image" 
                />
              ) : (
                <div className="profile-image-placeholder">
                  <span>Upload Image</span>
                </div>
              )}
              <div className="image-upload-overlay">
                <span>Change Photo</span>
              </div>
            </div>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageUpload}
              className="hidden-file-input"
              accept="image/*"
            />
          </div>
          
          {/* User Information Section */}
          <div className="form-section">
            <h3>Personal Information</h3>
            
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={userData.name}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={userData.email}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>
          
          {/* Password Change Section */}
          <div className="form-section">
            <h3>Change Password</h3>
            <p className="password-info">Leave blank if you don't want to change your password</p>
            
            <div className="form-group">
              <label htmlFor="password">Current Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={userData.password}
                onChange={handleInputChange}
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="newPassword">New Password</label>
              <input
                type="password"
                id="newPassword"
                name="newPassword"
                value={userData.newPassword}
                onChange={handleInputChange}
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm New Password</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={userData.confirmPassword}
                onChange={handleInputChange}
              />
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="form-actions">
            <button type="submit" className="btn-primary">Save Changes</button>
            <button 
              type="button" 
              className="btn-secondary" 
              onClick={() => navigate('/home')}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserProfile;
