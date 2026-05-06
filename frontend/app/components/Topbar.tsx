"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function Topbar() {
  const [user, setUser] = useState<any>(null);
  const [showLogout, setShowLogout] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get("http://localhost:5139/api/Medical/get-profile");
        setUser(res.data);
      } catch (err) {
        const savedData = localStorage.getItem("userProfile");
        if (savedData) setUser(JSON.parse(savedData));
      }
    };

    fetchProfile();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userProfile");
    router.push("/login");
  };

  return (
    <nav className="bg-[#0033ad] w-full py-3 px-6 flex justify-between items-center shadow-lg sticky top-0 z-50">
      {/* Left Side: Logo */}
      <div className="flex flex-col items-start leading-none">
        <div className="flex items-center gap-1">
          <span className="text-white text-2xl font-black tracking-tighter">hfiles</span>
          <div className="bg-white rounded-sm px-0.5 leading-none">
            <span className="text-[#0033ad] text-lg font-bold">+</span>
          </div>
        </div>
        <span className="text-white text-[10px] tracking-[0.2em] font-bold uppercase opacity-90">
          Health Files
        </span>
      </div>

      {/* Right Side: Profile & Logout */}
      <div className="relative">
        <div 
          className="w-12 h-12 rounded-full border-2 border-yellow-400 overflow-hidden shadow-md cursor-pointer hover:scale-105 transition-transform active:scale-95"
          onClick={() => setShowLogout(!showLogout)}
        >
          {user?.profilePic ? (
            <img 
              src={user.profilePic} 
              alt="Profile" 
              className="w-full h-full object-cover"
              onError={(e) => { e.currentTarget.src = "https://via.placeholder.com/150"; }}
            />
          ) : (
            <div className="w-full h-full bg-blue-800 flex items-center justify-center text-white font-bold">
              {user?.name ? user.name[0].toUpperCase() : "U"}
            </div>
          )}
        </div>

        {/* Logout Dropdown */}
        {showLogout && (
          <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-xl py-2 border border-gray-200 z-60">
            <div className="px-4 py-2 border-b border-gray-100">
              <p className="text-xs text-gray-500 font-bold uppercase">Account</p>
              <p className="text-sm font-medium text-black truncate">{user?.name}</p>
            </div>
            <button 
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 font-bold transition-colors"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}