"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function SignupPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    gender: "Male"
  });
  const [file, setFile] = useState<File | null>(null);
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = new FormData();
    data.append("FullName", formData.fullName);
    data.append("Email", formData.email);
    data.append("Phone", formData.phone);
    data.append("Password", formData.password);
    data.append("Gender", formData.gender);
    if (file) data.append("ProfilePic", file);

    try {
      await axios.post("http://localhost:5139/api/Auth/signup", data);
      alert("Registration Successful!");
      router.push("/login");
    } catch (err) {
      alert("Signup failed! Check if email already exists.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200 p-4">
      <form onSubmit={handleSignup} className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md space-y-4 border border-gray-100">
        <h2 className="text-3xl font-bold text-[#0033ad] text-center mb-2">Create Account</h2>
        
        <div className="space-y-3">
          {/* Full Name */}
          <div>
            <label className="block text-sm font-bold text-black mb-1">Full Name</label>
            <input type="text" placeholder="Enter full name" className="w-full border border-gray-400 p-3 rounded-lg bg-white text-black font-medium" 
              style={{ color: "black" }} onChange={(e) => setFormData({...formData, fullName: e.target.value})} required />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-bold text-black mb-1">Email</label>
            <input type="email" placeholder="Enter email" className="w-full border border-gray-400 p-3 rounded-lg bg-white text-black font-medium" 
              style={{ color: "black" }} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-bold text-black mb-1">Phone Number</label>
            <input type="text" placeholder="Enter phone number" className="w-full border border-gray-400 p-3 rounded-lg bg-white text-black font-medium" 
              style={{ color: "black" }} onChange={(e) => setFormData({...formData, phone: e.target.value})} required />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-bold text-black mb-1">Password</label>
            <input type="password" placeholder="Create password" className="w-full border border-gray-400 p-3 rounded-lg bg-white text-black font-medium" 
              style={{ color: "black" }} onChange={(e) => setFormData({...formData, password: e.target.value})} required />
          </div>

          {/* Gender */}
          <div>
            <label className="block text-sm font-bold text-black mb-1">Gender</label>
            <select className="w-full border border-gray-400 p-3 rounded-lg bg-white text-black font-medium" 
              style={{ color: "black" }} onChange={(e) => setFormData({...formData, gender: e.target.value})}>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          {/* Profile Picture */}
          <div className="flex flex-col gap-1 pt-2">
            <label className="text-sm font-bold text-black">Profile Picture</label>
            <input type="file" accept="image/*" className="text-black text-sm"
              onChange={(e) => setFile(e.target.files?.[0] || null)} />
          </div>
        </div>

        <button type="submit" className="w-full bg-[#0033ad] text-white py-3 rounded-lg font-bold hover:bg-blue-800 shadow-md transition text-lg mt-4">
          Sign Up
        </button>

        <p className="text-center text-black font-medium mt-2">
          Already have an account?{" "}
          <button type="button" onClick={() => router.push("/login")} className="text-blue-700 font-extrabold hover:underline">
            Login
          </button>
        </p>
      </form>
    </div>
  );
}