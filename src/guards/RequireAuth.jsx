import { useAuth } from "../contexts/AuthContext";
import { Navigate, useLocation } from "react-router-dom";

export const RequireAuth = ({ children, allowedRoles }) => {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  const userRole = user.user?.role || user.role;

  if (allowedRoles && !allowedRoles.includes(userRole)) {
    console.log("Access denied. User role:", userRole, "Allowed roles:", allowedRoles);
    return <Navigate to="/home" replace />;
  }

  return children;
};