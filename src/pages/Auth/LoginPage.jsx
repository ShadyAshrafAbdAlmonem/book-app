import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import "./logInComponentStyle.css";
import { useAuth } from "../../contexts/AuthContext";

export default function LoginComponent() {
  const navigate = useNavigate();
  const { login } = useAuth(); 
  const [formData, setFormData] = useState(null);
  const [loading, setLoading] = useState(false);



useEffect(() => {
  if (!formData) return;

  const postData = async () => {
    try {
      setLoading(true);

      await axios.post("https://jsonplaceholder.typicode.com/posts", formData);

      const storedUserKey = `authUser_${formData.email}`;
      const storedUser = localStorage.getItem(storedUserKey);

      if (!storedUser) {
        alert("Account not found. Did you run seedFakeAccounts()?");
        return;
      }

      const user = JSON.parse(storedUser);

      login(user);

      const redirectMap = {
        admin: "/admin-dashboard",
        assistant: "/Dashboard-assistants",
        user: "/home",
      };
      navigate(redirectMap[user.role] || "/home");
    } catch (error) {
      console.error("Login failed:", error);
      alert("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  postData();
}, [formData, login, navigate]);

  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });

  return (
    <div className="login-container">
      <h1>Login</h1>

      <Formik
        initialValues={{ email: "", password: "" }}
        validationSchema={validationSchema}
        onSubmit={(values, { setSubmitting }) => {
          setFormData(values); 
          setSubmitting(false);
        }}
      >
        {({ isSubmitting }) => (
          <Form>
            <div className="input-container">
              <label htmlFor="email">Email:</label>
              <Field type="email" id="email" name="email" />
              <ErrorMessage
                name="email"
                component="div"
                className="error-message"
              />
            </div>

            <div className="input-container">
              <label htmlFor="password">Password:</label>
              <Field type="password" id="password" name="password" />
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
    </div>
  );
}