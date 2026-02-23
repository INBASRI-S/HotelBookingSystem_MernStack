import React, { createContext, useState, useContext, useEffect } from "react";
const AuthContext = createContext(null);
const API_BASE = "http://localhost:5000/api";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  useEffect(() => {
    const stored = localStorage.getItem("auth");
    if (stored) {
      const parsed = JSON.parse(stored);
      setUser(parsed.user);
      setToken(parsed.token);
    }
  }, []);
  const save = (userData, jwt) => {
    setUser(userData);
    setToken(jwt);
    localStorage.setItem("auth", JSON.stringify({ user: userData, token: jwt }));
  };
  const clear = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("auth");
  };
  const signup = async (email, password) => {
    const res = await fetch(`${API_BASE}/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) throw new Error("Signup failed");
    const data = await res.json();
    save({ email: data.email, id: data.id }, data.token);
    return data;
  };
  const login = async (email, password) => {
    const res = await fetch(`${API_BASE}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) throw new Error("Login failed");
    const data = await res.json();
    save({ email: data.email, id: data.id }, data.token);
    return data;
  };
  const logout = () => clear();
  return (
    <AuthContext.Provider value={{ user, token, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
export const useAuth = () => {
  return useContext(AuthContext);
};