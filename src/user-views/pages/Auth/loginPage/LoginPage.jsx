import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import "./logInComponentStyle.css";
import { useAuth } from "../../../../contexts/AuthContext";

export default function LoginComponent() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values) => {
    setLoading(true);
    setError("");

    try {
      await new Promise((resolve) => setTimeout(resolve, 800));

      const { email, password } = values;

      const userKey = `authUser_${email}`;
      const storedUser = localStorage.getItem(userKey);
      if (!storedUser) throw new Error("No account found with this email.");

      const user = JSON.parse(storedUser);

      if (user.password !== password) throw new Error("Incorrect password.");

      const tokenKey = `authToken_${email}`;
      const token = localStorage.getItem(tokenKey);
      if (!token)
        throw new Error("Authentication token missing. Try re-seeding accounts.");

      login({ user, token });

      const roleRoutes = {
        admin: "/admin-dashboard",
        assistant: "/Dashboard-assistants",
        user: "/home",
      };
      const redirectTo = roleRoutes[user.role] || "/home";
      navigate(redirectTo);

      console.log(`Logged in as ${user.name} (${user.role})`);
    } catch (err) {
      console.error("Login error:", err);
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <h1>Login</h1>

      {error && <div className="submission-error">{error}</div>}

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="input-container">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            placeholder="john@example.com"
            {...register("email")}
          />
          {errors.email && (
            <div className="error-message">{errors.email.message}</div>
          )}
        </div>

        <div className="input-container">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            placeholder="••••••••"
            {...register("password")}
          />
          {errors.password && (
            <div className="error-message">{errors.password.message}</div>
          )}
        </div>

        <button type="submit" disabled={isSubmitting || loading}>
          {loading ? "Logging in..." : "Log In"}
        </button>
      </form>

      <div className="forgot-password">
        <span onClick={() => navigate("/forgot-password")}>
          Forgot Password?
        </span>
      </div>

      <div className="signup-link">
        <p>
          Don't have an account?{" "}
          <span onClick={() => navigate("/")}>Sign up</span>
        </p>
      </div>
    </div>
  );
}