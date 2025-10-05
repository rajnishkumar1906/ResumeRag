import React, { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AppContext } from "../context/AppContext";

const Login = () => {
  const navigate = useNavigate();
  // Destructure state and functions from AppContext
  const { userState, setUserState, login, signup, isLoggedIn } = useContext(AppContext);

  const [formData, setFormData] = useState({
    username: "", 
    first_name: "", 
    last_name: "", 
    email: "", 
    password: ""
  });

  // Redirect if already logged in
  useEffect(() => {
    if (isLoggedIn) navigate("/", { replace: true });
  }, [isLoggedIn, navigate]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (userState === "login") {
      // 1. Handle Login
      const res = await login({ email: formData.email, password: formData.password });
      
      if (res.success) {
        toast.success(res.message);
        navigate("/", { replace: true });
      } else {
        toast.error(res.message);
      }
    } else {
      // 2. Handle Signup
      const res = await signup(formData);
      
      if (res.success) {
        toast.success(res.message);
        
        // Automatically log in user after successful signup
        const loginRes = await login({ email: formData.email, password: formData.password });
        if (loginRes.success) {
          navigate("/", { replace: true });
        } else {
          toast.error("Login failed after signup. Please login manually.");
        }
      } else {
        toast.error(res.message);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-blue-300 to-blue-500 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-2xl">
        <h1 className="text-3xl font-bold text-center mb-4 text-gray-800">
          {userState === "login" ? "Login to ResumeRAG" : "Create Account"}
        </h1>
        <p className="text-center text-sm text-gray-500 mb-6">
          {userState === "login" 
            ? "Access your dashboard to manage resumes." 
            : "Get started with your new account."}
        </p>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {userState === "signup" && <>
            <input 
              type="text" 
              name="username" 
              placeholder="Username" 
              onChange={handleChange} 
              required
              className="p-3 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
            />
            <div className="flex gap-2">
              <input 
                type="text" 
                name="first_name" 
                placeholder="First Name" 
                onChange={handleChange} 
                className="p-3 border border-gray-300 rounded w-1/2 focus:ring-blue-500 focus:border-blue-500"
              />
              <input 
                type="text" 
                name="last_name" 
                placeholder="Last Name" 
                onChange={handleChange} 
                className="p-3 border border-gray-300 rounded w-1/2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </>}
          
          <input 
            type="email" 
            name="email" 
            placeholder="Email" 
            onChange={handleChange} 
            required
            className="p-3 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
          />
          <input 
            type="password" 
            name="password" 
            placeholder="Password" 
            onChange={handleChange} 
            required
            className="p-3 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
          />
          
          <button 
            type="submit" 
            className="bg-blue-700 text-white py-3 rounded mt-2 font-semibold hover:bg-blue-800 transition duration-150"
          >
            {userState === "login" ? "Login" : "Sign Up"}
          </button>
        </form>
        
        <p className="mt-6 text-center text-sm">
          {userState === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
          <span 
            onClick={() => setUserState(userState === "login" ? "signup" : "login")} 
            className="text-blue-600 font-medium cursor-pointer hover:text-blue-800 transition"
          >
            {userState === "login" ? "Sign Up" : "Login"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;