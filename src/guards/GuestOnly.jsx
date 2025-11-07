import { useAuth } from "../contexts/AuthContext";
import { Navigate, useLocation } from "react-router-dom";

export const GuestOnly = ({ children }) => {
  const { user } = useAuth();
  const location = useLocation();

  if (user) {
    const redirect = location.state?.from?.pathname || "/home";
    return <Navigate to={redirect} replace />;
  }

  return children;
};