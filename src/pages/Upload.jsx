import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [type, setType] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleUpload = async () => {
    if (!file || !type) {
      setError("All fields required");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess(false);

      const formData = new FormData();
      formData.append("file", file);
      formData.append("type", type);

      const userData = localStorage.getItem("userData");
      formData.append("userData", userData);

      await axios.post("http://localhost:5000/upload", formData);

      setSuccess(true);
      setFile(null);
      setType("");
    } catch {
      setError("Upload failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Navbar */}
      <div className="w-full">
        <Navbar />
      </div>

      <div className="flex-1 p-4 max-w-xl mx-auto w-full">
        <div className="bg-white p-5 rounded-xl space-y-4 shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
          <h2 className="text-xl font-bold text-gray-900">Upload Documents</h2>
          <p className="text-sm text-gray-600">
            Upload Government ID, Passport, Driver's License, Proof of Address, or W9.
          </p>

          <input 
            type="file" 
            onChange={(e) => setFile(e.target.files[0])} 
            className="w-full border p-2 rounded" 
          />

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full border p-2 rounded"
          >
            <option value="">Select File Type</option>
            <option>Government ID Card (Front)</option>
            <option>Government ID Card (Back)</option>
            <option>Passport</option>
            <option>Driver's License (Front)</option>
            <option>Driver's License (Back)</option>
            <option>Proof of Address</option>
            <option>W9</option>
            <option>EinLetter</option>
            <option>FormationDocument</option>
            <option>OperatingAgreement</option>
          </select>

          {error && <p className="text-red-500 text-sm">{error}</p>}
          {success && <p className="text-green-600 text-sm">Upload successful!</p>}

          <button
            onClick={handleUpload}
            disabled={loading}
            className="bg-[#1565C0] hover:bg-[#0D47A1] active:scale-[0.98] transition-all text-white px-4 py-2 rounded-lg font-medium shadow-md w-full disabled:opacity-50"
          >
            {loading ? "Uploading..." : "Upload"}
          </button>
        </div>
      </div>
    </div>
  );
}
