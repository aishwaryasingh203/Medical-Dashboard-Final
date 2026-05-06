"use client";
import { useState } from "react";
import axios from "axios";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5139/api/Medical/forgot-password", { email });
      setMessage(res.data.message);
    } catch (err) {
      setMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
        <h2 className="text-2xl font-black text-[#0033ad] mb-2">Forgot Password?</h2>
        <p className="text-gray-500 text-sm mb-6">Enter your email to reset your account.</p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            type="email" 
            placeholder="Enter your email"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-black"
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button 
            type="submit" 
            className="w-full bg-[#0033ad] text-white py-3 rounded-lg font-bold hover:bg-blue-800 transition"
          >
            Send Reset Link
          </button>
        </form>
        {message && <p className="mt-4 text-center text-sm font-medium text-blue-600">{message}</p>}
      </div>
    </div>
  );
}