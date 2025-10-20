"use client";
import { createContext, useState, useContext, useEffect } from "react";
import { useRouter } from "next/navigation";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const router = useRouter();

  // Load saved user from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem("currentUser");
    if (savedUser) setCurrentUser(JSON.parse(savedUser));
  }, []);

  // Save user to localStorage
  useEffect(() => {
    if (currentUser)
      localStorage.setItem("currentUser", JSON.stringify(currentUser));
    else localStorage.removeItem("currentUser");
  }, [currentUser]);

  const register = (name, email, password) => {
    const exists = users.find((u) => u.email === email);
    if (exists) return { success: false, message: "Email already exists" };

    const newUser = { name, email, password };
    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    router.push("/");
    return { success: true, message: "Registered successfully" };
  };

  const login = (email, password) => {
    const user = users.find(
      (u) => u.email === email && u.password === password
    );
    if (!user) return { success: false, message: "Invalid credentials" };

    setCurrentUser(user);
    router.push("/");
    return { success: true, message: "Login successful" };
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem("currentUser");
    router.push("/auth/login");
  };

  return (
    <AuthContext.Provider
      value={{ users, currentUser, register, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
