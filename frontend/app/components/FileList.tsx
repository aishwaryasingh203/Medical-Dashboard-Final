"use client";
import { useEffect, useState } from "react";
import axios from "axios";

export default function FileList() {
  const [files, setFiles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchFiles = async () => {
    try {
      const res = await axios.get("http://localhost:5139/api/Medical/records");
      setFiles(res.data);
    } catch (err) {
      console.error("Error fetching files", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this?")) {
      try {
        await axios.delete(`http://localhost:5139/api/Medical/delete/${id}`);
        fetchFiles(); 
      } catch (err) {
        alert("Delete failed");
      }
    }
  };

  if (loading) return <p className="text-center text-black">Loading files...</p>;

  return (
    <div className="bg-white p-6 rounded-xl shadow-md text-black">
      <h2 className="text-xl font-bold mb-4">Uploaded Files</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {files.length === 0 ? (
          <p className="text-gray-500">No files uploaded yet</p>
        ) : (
          files.map((file) => (
            <div key={file.id} className="border p-4 rounded-lg shadow-sm hover:border-blue-300 transition">
              <div className="h-24 bg-blue-50 flex items-center justify-center mb-2 rounded font-bold text-blue-400">
                {file.fileType}
              </div>
              <p className="font-semibold truncate">{file.fileName}</p>
              <p className="text-xs text-gray-400">{new Date(file.uploadedAt).toLocaleDateString()}</p>
              <div className="flex gap-2 mt-3">
                <a 
                  href={`http://localhost:5139/Uploads/${file.filePath}`} 
                  target="_blank" 
                  className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600"
                >
                  View
                </a>
                <button 
                  onClick={() => handleDelete(file.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}