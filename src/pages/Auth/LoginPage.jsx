// LoginComponent.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import "./logInComponentStyle.css";
import { useAuth } from "../../contexts/AuthContext";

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

const handleLogin = async (values) => {
  setLoading(true);
  setError("");

  try {
    // 1. Simulate network delay (remove in real app)
    await new Promise((resolve) => setTimeout(resolve, 800));

    const { email, password } = values;

    // 2. Fetch stored user
    const userKey = `authUser_${email}`;
    const storedUser = localStorage.getItem(userKey);

    if (!storedUser) {
      throw new Error("No account found with this email.");
    }

    const user = JSON.parse(storedUser);

    // 3. Verify password (in real app: use bcrypt.compare)
    if (user.password !== password) {
      throw new Error("Incorrect password.");
    }

    // 4. Get JWT token
    const tokenKey = `authToken_${email}`;
    const token = localStorage.getItem(tokenKey);

    if (!token) {
      throw new Error("Authentication token missing. Try re-seeding accounts.");
    }

    // 5. Log in via AuthContext
    login({ user, token });

    // 6. Role-based redirect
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

      <Formik
        initialValues={{ email: "", password: "" }}
        validationSchema={validationSchema}
        onSubmit={handleLogin}
      >
        {({ isSubmitting }) => (
          <Form>
            <div className="input-container">
              <label htmlFor="email">Email:</label>
              <Field
                type="email"
                id="email"
                name="email"
                placeholder="john@example.com"
              />
              <ErrorMessage
                name="email"
                component="div"
                className="error-message"
              />
            </div>

            <div className="input-container">
              <label htmlFor="password">Password:</label>
              <Field
                type="password"
                id="password"
                name="password"
                placeholder="••••••••"
              />
              <ErrorMessage
                name="password"
                component="div"
                className="error-message"
              />
            </div>

            <button type="submit" disabled={isSubmitting || loading}>
              {loading ? "Logging in..." : "Log In"}
            </button>
          </Form>
        )}
      </Formik>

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