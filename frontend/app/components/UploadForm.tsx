"use client";
import { useState } from "react";
import axios from "axios";

export default function UploadForm() {
  const [file, setFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState("");
  const [fileType, setFileType] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file || !fileName || !fileType) {
      alert("Please fill all fields and select a file!");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("fileName", fileName);
    formData.append("fileType", fileType);

    setLoading(true);
    try {
      await axios.post("http://localhost:5139/api/Medical/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("File uploaded successfully!");
      window.location.reload();
    } catch (error) {
      console.error("Upload failed", error);
      alert("Error uploading file.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md text-black">
      <h2 className="text-xl font-bold mb-4">Upload Medical File</h2>
      
      <select 
        className="border p-2 w-full mb-3 rounded"
        onChange={(e) => setFileType(e.target.value)}
      >
        <option value="">Select File Type</option>
        <option value="Lab Report">Lab Report</option>
        <option value="Prescription">Prescription</option>
        <option value="X-Ray">X-Ray</option>
      </select>

      <input
        placeholder="Enter File Name"
        className="border p-2 w-full mb-3 rounded"
        onChange={(e) => setFileName(e.target.value)}
      />

      <input
        type="file"
        className="mb-4 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
        onChange={(e: any) => setFile(e.target.files[0])}
      />

      <button 
        onClick={handleUpload}
        disabled={loading}
        className={`w-full py-2 rounded text-white ${loading ? 'bg-gray-400' : 'bg-green-600 hover:bg-green-700'}`}
      >
        {loading ? "Uploading..." : "Submit File"}
      </button>
    </div>
  );
}