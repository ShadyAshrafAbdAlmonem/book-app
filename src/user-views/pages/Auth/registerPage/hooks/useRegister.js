import { useState } from "react";
import axios from "axios";

export const useRegister = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const register = async (formData) => {
    setIsSubmitting(true);
    setError("");

    try {
      const { confirmPassword, ...apiData } = formData;

      const response = await axios.post(
        "https://your-api-endpoint.com/register",
        apiData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      console.log("Registration successful:", response.data);
      return { success: true, data: response.data };
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.message ||
        "Registration failed. Please try again.";

      console.error("Registration error:", err);
      setError(message);
      return { success: false, error: message };
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    register,
    isSubmitting,
    error,
    setError, 
  };
};