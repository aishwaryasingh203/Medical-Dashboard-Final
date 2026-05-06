"use client";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5139/api/Auth/login", { email, password });
      localStorage.setItem("userProfile", JSON.stringify(res.data.user));
      alert("Login Successful!");
      router.push("/");
    } catch (err) {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h2 className="text-3xl font-extrabold text-[#0033ad] text-center mb-6">Welcome Back</h2>
        
        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email Field */}
          <div>
            <label className="block text-sm font-bold text-black mb-1">Email Address</label>
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="w-full border border-gray-400 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white text-black font-medium"
              style={{ color: "black" }} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-sm font-bold text-black mb-1">Password</label>
            <input 
              type="password" 
              placeholder="Enter your password" 
              className="w-full border border-gray-400 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white text-black font-medium"
              style={{ color: "black" }}
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
          </div>
          
          <div className="text-right">
            <button 
              type="button" 
              onClick={() => router.push("/forgot-password")}
              className="text-sm text-blue-700 font-bold hover:underline"
            >
              Forgot Password?
            </button>
          </div>

          <button type="submit" className="w-full bg-[#0033ad] text-white py-3 rounded-lg font-bold hover:bg-blue-800 shadow-md transition text-lg">
            Login
          </button>
        </form>

        <p className="text-center mt-6 text-black font-medium">
          Don't have an account?{" "}
          <button 
            onClick={() => router.push("/signup")}
            className="text-blue-700 font-extrabold hover:underline"
          >
            Sign Up
          </button>
        </p>
      </div>
    </div>
  );
}