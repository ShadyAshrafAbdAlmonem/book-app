import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm, useFieldArray } from "react-hook-form";
import { useRegister } from "../registerPage/hooks/useRegister";
import "./firstComponentStyle.css";

export default function FirstComponent() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState("facebook");
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const { register: registerUser, isSubmitting, submissionError } = useRegister();

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
    trigger,
  } = useForm({
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      phone: "",
      dateOfBirth: "",
      socialMedia: [
        { platform: "facebook", email: "" },
        { platform: "twitter", email: "" },
        { platform: "gmail", email: "" },
        { platform: "youtube", email: "" },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "socialMedia",
  });

  const password = watch("password");

  const complexPasswordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/;
  const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;

  const handleBlur = async (fieldName) => {
    await trigger(fieldName);
  };

  const addPlatformInput = (platform) => {
    append({ platform, email: "" });
  };

  const groupFieldsByPlatform = () => {
    const grouped = {};
    fields.forEach((field) => {
      if (!grouped[field.platform]) grouped[field.platform] = [];
      grouped[field.platform].push(field);
    });
    return grouped;
  };

  const groupedFields = groupFieldsByPlatform();

  const platformConfig = {
    facebook: { name: "Facebook:", color: "#002b64ff" },
    twitter: { name: "Twitter:", color: "#006effff" },
    gmail: { name: "Gmail:", color: "#EA4335" },
    youtube: { name: "YouTube:", color: "#FF0000" },
    linkedin: { name: "LinkedIn:", color: "#0077B5" },
    reddit: { name: "Reddit:", color: "#FF4500" },
    instagram: { name: "Instagram:", color: "#C13584" },
  };

  const onSubmit = async (data) => {
    const result = await registerUser(data);

    if (result.success) {
      setShowSuccessMessage(true);
      // Navigate to login after 3 seconds
      setTimeout(() => {
        navigate("/login");
      }, 3000);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="form-container">
        <h1>Create Account</h1>

        {showSuccessMessage && (
          <div className="success-message">
            <svg className="success-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <p>Account created successfully!</p>
            <p className="redirect-text">Redirecting to login page...</p>
          </div>
        )}

        {submissionError && (
          <div className="submission-error">{submissionError}</div>
        )}

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <input
              type="text"
              id="name"
              placeholder=" "
              {...register("name", {
                required: "Name is required",
                pattern: {
                  value: /^[A-Za-z ]+$/,
                  message: "Please use English letters only",
                },
              })}
              onBlur={() => handleBlur("name")}
            />
            <label htmlFor="name">Full Name</label>
            {errors.name && <p className="error-message">{errors.name.message}</p>}
          </div>

          <div className="form-group">
            <input
              type="email"
              id="email"
              placeholder=" "
              {...register("email", {
                required: "Email is required",
                pattern: { value: emailRegex, message: "Invalid email address" },
              })}
              onBlur={() => handleBlur("email")}
            />
            <label htmlFor="email">Email Address</label>
            {errors.email && <p className="error-message">{errors.email.message}</p>}
          </div>

          <div className="form-group input-container">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              placeholder=" "
              {...register("password", {
                required: "Password is required",
                minLength: { value: 8, message: "At least 8 characters" },
                pattern: {
                  value: complexPasswordRegex,
                  message: "Must contain uppercase, lowercase, number & special char",
                },
              })}
              onBlur={() => handleBlur("password")}
            />
            <label htmlFor="password">Password</label>
            <span
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </span>
            {errors.password && <p className="error-message">{errors.password.message}</p>}
          </div>

          <div className="form-group input-container">
            <input
              type={showConfirmPassword ? "text" : "password"}
              id="confirmPassword"
              placeholder=" "
              {...register("confirmPassword", {
                required: "Please confirm your password",
                validate: (val) => val === password || "Passwords do not match",
              })}
              onBlur={() => handleBlur("confirmPassword")}
            />
            <label htmlFor="confirmPassword">Confirm Password</label>
            <span
              className="toggle-password"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? "Hide" : "Show"}
            </span>
            {errors.confirmPassword && (
              <p className="error-message">{errors.confirmPassword.message}</p>
            )}
          </div>

          <div className="form-group">
            <input
              type="tel"
              id="phone"
              placeholder=" "
              {...register("phone", {
                required: "Phone number is required",
                pattern: { value: phoneRegex, message: "Invalid phone number" },
              })}
              onBlur={() => handleBlur("phone")}
            />
            <label htmlFor="phone">Phone Number</label>
            {errors.phone && <p className="error-message">{errors.phone.message}</p>}
          </div>

          <div className="form-group">
            <input
              type="date"
              id="dateOfBirth"
              {...register("dateOfBirth", {
                required: "Date of birth is required",
                validate: (value) => {
                  const age = new Date().getFullYear() - new Date(value).getFullYear();
                  return age >= 13 || "You must be at least 13 years old";
                },
              })}
              onBlur={() => handleBlur("dateOfBirth")}
            />
            <label htmlFor="dateOfBirth">Date of Birth</label>
            {errors.dateOfBirth && (
              <p className="error-message">{errors.dateOfBirth.message}</p>
            )}
          </div>

          <div className="social-media-section">
            <h3>Social Media Accounts</h3>

            <div className="platform-selector">
              <select
                value={selectedPlatform}
                onChange={(e) => setSelectedPlatform(e.target.value)}
              >
                {Object.keys(platformConfig).map((key) => (
                  <option key={key} value={key}>
                    {platformConfig[key].name}
                  </option>
                ))}
              </select>
              <button type="button" onClick={() => addPlatformInput(selectedPlatform)}>
                Add
              </button>
            </div>

            {Object.entries(groupedFields).map(([platform, platformFields]) => {
              const config = platformConfig[platform];
              if (!config) return null;

              return (
                <div key={platform} className="platform-group">
                  <div className="platform-header" style={{ backgroundColor: config.color }}>
                    {config.name}
                  </div>

                  {platformFields.map((field) => {
                    const idx = fields.findIndex((f) => f.id === field.id);

                    return (
                      <div key={field.id} className="social-media-input">
                        <div className="input-with-buttons">
                          <input
                            type="email"
                            placeholder={`Your ${platform} email`}
                            {...register(`socialMedia.${idx}.email`, {
                              required: `${config.name} email required`,
                              pattern: { value: emailRegex, message: "Invalid email" },
                            })}
                            onBlur={() => handleBlur(`socialMedia.${idx}.email`)}
                          />

                          <div className="button-group">
                            <button
                              type="button"
                              className="add-button"
                              onClick={() => addPlatformInput(platform)}
                            >
                              +
                            </button>
                            {platformFields.length > 1 && (
                              <button
                                type="button"
                                className="remove-button"
                                onClick={() => remove(idx)}
                              >
                                −
                              </button>
                            )}
                          </div>
                        </div>

                        {errors.socialMedia?.[idx]?.email && (
                          <p className="error-message">
                            {errors.socialMedia[idx].email.message}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>

          <button
            type="submit"
            className="submit-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <div className="login-link">
          <p>Already have an account?</p>
          <button onClick={() => navigate("/login")}>Log In</button>
        </div>
      </div>
    </div>
  );
}