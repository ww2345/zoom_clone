import { createContext, useState } from "react";
import axios from "axios";

export const AuthContext = createContext({});

const client = axios.create({
  baseURL: "http://localhost:8000/api/v1/users",
});

export const AuthProvider = ({ children }) => {
  const [userData, setUserData] = useState({});

  const handleRegister = async (name, email, username, password) => {
    const response = await client.post("/register", {
      name,
      email,
      username,
      password,
    });

    return response.data;
  };

  const handleLogin = async (username, password) => {
    const response = await client.post("/login", {
      username,
      password,
    });

    if (response?.data?.token) {
      localStorage.setItem("token", response.data.token);
    }

    return response.data;
  };

  const data = {
    userData,
    setUserData,
    handleRegister,
    handleLogin,
  };

  return <AuthContext.Provider value={data}>{children}</AuthContext.Provider>;
};