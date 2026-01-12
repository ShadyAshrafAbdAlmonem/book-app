import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useRegister } from "../registerPage/hooks/useRegister";
import "./firstComponentStyle.css";

export default function FirstComponent() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const { register: registerUser, isSubmitting, submissionError } = useRegister();

  const {
    register,
    handleSubmit,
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
    },
  });

  const password = watch("password");

  const complexPasswordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/;
  const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;

  const handleBlur = async (fieldName) => {
    await trigger(fieldName);
  };

  const onSubmit = async (data) => {
    const result = await registerUser(data);

    if (result.success) {
      setShowSuccessMessage(true);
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