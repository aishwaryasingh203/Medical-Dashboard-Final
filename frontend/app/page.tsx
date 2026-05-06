"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Topbar from "./components/Topbar";
import ProfileCard from "./components/ProfileCard";
import UploadForm from "./components/UploadForm";
import FileList from "./components/FileList";

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = localStorage.getItem("userProfile");
    if (!user) {
      router.push("/login"); 
    } else {
      setLoading(false);
    }
  }, [router]);

  if (loading) return <div className="h-screen flex items-center justify-center text-black">Loading...</div>;

  return (
    <><Topbar />
    <main className="p-6 bg-gray-100 min-h-screen">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <ProfileCard />
        </div>
        <div className="md:col-span-2 space-y-6">
          <UploadForm />  
          <FileList />
        </div>
      </div>
    </main>
    </>
  );
}