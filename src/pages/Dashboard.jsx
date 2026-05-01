import { useNavigate } from "react-router-dom";
import { TrendingUp, ClipboardList } from "lucide-react";
import Navbar from "../components/Navbar";
import useAuthCheck from "../hooks/useAuthCheck";
import useUser from "../hooks/useUser";
import { PrimaryButton } from "../components/Button";

export default function Dashboard() {
  const navigate = useNavigate();
  useAuthCheck();
  const { user, loading } = useUser();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F3F4F6] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const userEmail = user?.email || "User";
  const businessType = user?.businessType;
  const paymentStatus = user?.paymentStatus;

  return (
    <div className="min-h-screen bg-[#F3F4F6]">
      <Navbar />
      <div className="px-4 py-6 flex justify-center">
        <div className="max-w-md w-full space-y-5">

        {/* WELCOME */}
        <div className="bg-white rounded-xl p-4 shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
          <h2 className="text-xl font-bold text-gray-800">
            Welcome, <span className="underline">{userEmail}</span>
          </h2>
          <p className="text-gray-500 mt-2 text-sm">
            Manage your business entities and documents
          </p>
        </div>

        {/* TRADING */}
        <div className="bg-[#DCEFF9] border border-[#A7D4F5] rounded-xl p-4 space-y-4 shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-lg transition-all">
          <div className="flex gap-4 items-start">
            <div className="bg-[#1E88E5] text-white w-12 h-12 rounded-full flex items-center justify-center">
              <TrendingUp size={20} />
            </div>

            <div>
              <h3 className="font-bold text-gray-800">
                Unlock DAG Trading for Your Business
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                Enable cryptocurrency trading powered by Uphold for any of your Wyoming-registered businesses.
              </p>
            </div>
          </div>

          <PrimaryButton className="w-full shadow-md !rounded-lg">
            Learn More →
          </PrimaryButton>
        </div>

        {/* SERVICE REQUESTS */}
        <div className="bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.06)]">

          {/* HEADER */}
          <div className="p-4 border-b flex items-center gap-2">
            <ClipboardList size={20} className="text-blue-600" />
            <h3 className="font-bold text-gray-800">
              Active Service Requests
            </h3>
          </div>

          {/* FILTER */}
          <div className="p-4 flex items-center justify-between">
            <select className="border rounded-lg px-3 py-2 text-sm text-gray-600">
              <option>All Types</option>
              <option>LLC</option>
              <option>Documents</option>
            </select>

            <label className="flex items-center gap-2 text-sm text-gray-600">
              <input type="checkbox" />
              Show Completed
            </label>
          </div>

          {/* NEW SERVICE */}
          <div className="px-4 pb-4">
            <PrimaryButton className="w-full shadow-md !rounded-lg">
              + New Service
            </PrimaryButton>
          </div>

          {/* ITEMS */}
          <div className="border-t">

            {businessType === "existing" && (
              <div
                onClick={() => navigate("/upload")}
                className="p-4 flex justify-between items-center cursor-pointer hover:bg-gray-50 transition-all"
              >
                <span>LLC Import</span>
                <span className="bg-yellow-400 text-white px-3 py-1 rounded-full text-xs">
                  Incomplete
                </span>
              </div>
            )}

            <div 
              key="llc-creation"
              className="p-4 flex justify-between items-center border-t hover:bg-gray-50 transition-all cursor-pointer"
              onClick={() => navigate("/info")}
            >
              <span>LLC Creation</span>
              <span
                className={`px-3 py-1 rounded-full text-xs text-white ${
                  paymentStatus === "paid"
                    ? "bg-green-500"
                    : paymentStatus === "pending"
                    ? "bg-blue-500"
                    : "bg-red-500"
                }`}
              >
                {paymentStatus === "paid"
                  ? "Paid"
                  : paymentStatus === "pending"
                  ? "Confirming Payment"
                  : "Payment Required"}
              </span>
            </div>

          </div>
        </div>

        {/* BUSINESS ENTITIES */}
        <div className="bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-lg transition-all">

          <div className="p-4 border-b font-bold text-gray-800">
            Business Entities
          </div>

          <div className="p-4 flex justify-between items-center">
            <div>
              <p className="font-medium">{user?.businessName || "Business Entity"}</p>
              <p className="text-xs text-gray-500">
                Expires {user?.expiryDate || "Soon"}
              </p>
            </div>

            <span className="bg-yellow-400 text-white px-3 py-1 rounded-full text-xs">
              Incomplete
            </span>
          </div>

        </div>

        {/* DOCUMENTS */}
        <div className="bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-lg transition-all">

          <div className="p-4 border-b font-bold text-gray-800">
            Documents
          </div>

          <div className="p-4 text-sm text-gray-500">
            No documents available
          </div>

        </div>

        {/* ADD BUSINESS */}
        <PrimaryButton className="w-full shadow-md !rounded-xl">
          Add Business
        </PrimaryButton>

        {/* FOOTER */}
        <p className="text-center text-xs text-gray-400">
          © 2026 Digital Ascension Group
        </p>

        </div>
      </div>
    </div>
  );
}