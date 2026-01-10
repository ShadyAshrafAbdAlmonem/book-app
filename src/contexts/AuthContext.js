import React, { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem("authUser");
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed.user) {
        setUser({ ...parsed.user, token: parsed.token });
      } else {
        setUser(parsed);
      }
    }
  }, []);

  const login = (userData) => {
    const enriched = {
      ...userData.user || userData,
      token: userData.token || "fake-jwt"
    };
    setUser(enriched);
    localStorage.setItem("authToken", enriched.token);
    localStorage.setItem("authUser", JSON.stringify(enriched));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("authToken");
    localStorage.removeItem("authUser");
    navigate("/login");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};