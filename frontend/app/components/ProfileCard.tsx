"use client";
import { useEffect, useState } from "react";
import axios from "axios";

export default function ProfileCard() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        // Backend se fresh data mangwa rahe hain
        const res = await axios.get("http://localhost:5139/api/Medical/get-profile");
        setUser(res.data);
      } catch (err) {
        console.error("Profile fetch error:", err);
        // Agar API fail ho toh localStorage fallback use karein
        const savedData = localStorage.getItem("userProfile");
        if (savedData) setUser(JSON.parse(savedData));
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) return <div className="p-6 bg-white rounded-xl shadow-md text-black">Loading...</div>;
  if (!user) return <div className="p-6 bg-white rounded-xl shadow-md text-black">No Profile Found</div>;

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md text-black border border-gray-100">
      <div className="flex items-center gap-4 mb-6">
        {/* Profile Image Logic */}
        <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-blue-600 shadow-md">
          {user.profilePic ? (
            <img 
              src={user.profilePic} 
              alt="Profile" 
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.src = "https://via.placeholder.com/150";
              }}
            />
          ) : (
            <div className="w-full h-full bg-blue-600 flex items-center justify-center text-white text-2xl font-bold">
              {user.name[0]?.toUpperCase()}
            </div>
          )}
        </div>

        <div>
          <h2 className="text-xl font-bold">{user.name}</h2>
          <p className="text-xs text-blue-500 font-semibold uppercase tracking-wider">{user.gender}</p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex flex-col">
          <span className="text-[10px] text-gray-400 uppercase font-bold">Email</span>
          <span className="text-sm font-medium">{user.email}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] text-gray-400 uppercase font-bold">Phone</span>
          <span className="text-sm font-medium">{user.phone}</span>
        </div>
      </div>
    </div>
  );
}