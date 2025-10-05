import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Use empty string/relative path for Vercel deployment. 
  // Vercel routes will handle proxying to the backend function based on vercel.json.
  const backendUrl = ""; 

  const [userState, setUserState] = useState("login"); // 'login' or 'signup'
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    checkUserLoggedIn();
  }, []);

  const checkUserLoggedIn = async () => {
    const token = localStorage.getItem("authToken");
    if (!token) {
      setIsLoggedIn(false);
      setUserData(null);
      return;
    }
    try {
      // API call using relative path: /auth/profile/
      const res = await axios.get(`${backendUrl}/auth/profile/`, {
        headers: { Authorization: `Token ${token}` },
      });
      setUserData(res.data.user);
      setIsLoggedIn(true);
    } catch {
      // If profile check fails (token expired/invalid), reset state
      setIsLoggedIn(false);
      setUserData(null);
      localStorage.removeItem("authToken");
    }
  };

  const signup = async ({ username, first_name, last_name, email, password }) => {
    try {
      // API call using relative path: /auth/signup/
      const res = await axios.post(`${backendUrl}/auth/signup/`, {
        username,
        first_name,
        last_name,
        email,
        password,
      });
      return { success: true, message: res.data.message };
    } catch (err) {
      return {
        success: false,
        // Django error messages are often under 'message' key
        message: err.response?.data?.message || "Signup failed", 
      };
    }
  };

  const login = async ({ email, password }) => {
    try {
      // API call using relative path: /auth/login/
      const res = await axios.post(`${backendUrl}/auth/login/`, { email, password });
      
      if (res.status === 200) {
        // Save the authentication token
        localStorage.setItem("authToken", res.data.token);
        // Fetch user details and update state
        await getUserData(); 
        setIsLoggedIn(true);
      }
      return { success: true, message: res.data.message };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || "Invalid credentials. Login failed",
      };
    }
  };

  const logoutUser = async () => {
    const token = localStorage.getItem("authToken");
    try {
      if (token) {
        // API call using relative path: /auth/logout/
        await axios.post(
          `${backendUrl}/auth/logout/`,
          {},
          { headers: { Authorization: `Token ${token}` } }
        );
      }
    } catch (err) {
      console.error("Logout error (non-critical):", err);
    } finally {
      // Always clear local storage and state regardless of API success
      localStorage.removeItem("authToken");
      setIsLoggedIn(false);
      setUserData(null);
    }
  };

  const getUserData = async () => {
    const token = localStorage.getItem("authToken");
    if (!token) return;
    try {
      // API call using relative path: /auth/profile/
      const res = await axios.get(`${backendUrl}/auth/profile/`, {
        headers: { Authorization: `Token ${token}` },
      });
      setUserData(res.data.user);
      setIsLoggedIn(true);
    } catch {
      setUserData(null);
      setIsLoggedIn(false);
      localStorage.removeItem("authToken");
    }
  };

  return (
    <AppContext.Provider
      value={{
        userState,
        setUserState,
        isLoggedIn,
        setIsLoggedIn,
        userData,
        signup,
        login,
        logoutUser,
        getUserData,
        backendUrl, // Exported as "" for use in other components
      }}
    >
      {children}
    </AppContext.Provider>
  );
};