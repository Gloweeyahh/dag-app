import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Profile() {
  const navigate = useNavigate();
  const data = JSON.parse(localStorage.getItem("userData")) || {};

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Navbar */}
      <div className="w-full">
        <Navbar />
      </div>

      <div className="flex-1 p-4 max-w-2xl mx-auto w-full">
        {/* Header Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-4">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-purple-500 rounded-full flex items-center justify-center text-white text-3xl font-bold">
              {data.firstName?.charAt(0) || data.email?.charAt(0) || 'U'}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {data.firstName} {data.middleName} {data.lastName}
              </h2>
              <p className="text-gray-500">{data.email}</p>
            </div>
          </div>
          <button 
            onClick={() => navigate('/personal')}
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition"
          >
            Edit Profile
          </button>
        </div>

        {/* Personal Information */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-4">
          <h3 className="font-bold text-lg text-gray-900 mb-4">Personal Information</h3>
          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-500">First Name</span>
              <span className="font-medium">{data.firstName || '-'}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-500">Middle Name</span>
              <span className="font-medium">{data.middleName || '-'}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-500">Last Name</span>
              <span className="font-medium">{data.lastName || '-'}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-500">Date of Birth</span>
              <span className="font-medium">{data.dob || '-'}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-500">Phone</span>
              <span className="font-medium">{data.phone || '-'}</span>
            </div>
          </div>
        </div>

        {/* Business Information */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-4">
          <h3 className="font-bold text-lg text-gray-900 mb-4">Business Information</h3>
          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-500">Business Name</span>
              <span className="font-medium">{data.businessName || '-'}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-500">Address</span>
              <span className="font-medium">{data.address || '-'}</span>
            </div>
          </div>
        </div>

        {/* Account Status */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-4">
          <h3 className="font-bold text-lg text-gray-900 mb-4">Account Status</h3>
          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-500">Email Verified</span>
              <span className="text-green-600 font-medium">✓ Verified</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-500">Profile Completion</span>
              <span className="font-medium">{data.firstName && data.lastName ? '100%' : '50%'}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-500">Payment Status</span>
              <span className="font-medium">{localStorage.getItem('paymentStatus') || 'Not Paid'}</span>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold text-lg text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-2">
            <button 
              onClick={() => navigate('/upload')}
              className="w-full text-left p-3 rounded-lg border hover:bg-gray-50 transition"
            >
              <span className="font-medium">📄 Upload Documents</span>
            </button>
            <button 
              onClick={() => navigate('/payment')}
              className="w-full text-left p-3 rounded-lg border hover:bg-gray-50 transition"
            >
              <span className="font-medium">💳 Make Payment</span>
            </button>
            <button 
              onClick={() => {
                localStorage.removeItem('token');
                localStorage.removeItem('userEmail');
                localStorage.removeItem('userData');
                navigate('/');
              }}
              className="w-full text-left p-3 rounded-lg border hover:bg-gray-50 transition text-red-600"
            >
              <span className="font-medium">🚪 Log Out</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
