import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import API from "../utils/api";
import logo from '../assets/favicon.png';

export default function ResetPassword() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const email = searchParams.get("email");

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // Check validity upfront without useEffect setState
  const isValidLink = token && email;

  const handleResetPassword = async () => {
    if (!isValidLink) {
      setError("Invalid reset link");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await API.post("/reset-password", {
        email,
        token,
        newPassword,
      });

      setSuccess(true);
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Password reset failed");
    } finally {
      setLoading(false);
    }
  };

  if (!isValidLink) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-8">
        <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-sm space-y-6">
          <div className="flex flex-col items-center gap-3">
            <img src={logo} alt="DAG Logo" className="h-16 w-16 rounded-2xl shadow-lg border-4 border-primary bg-white" />
            <h2 className="text-2xl font-bold text-center">Invalid Link</h2>
            <p className="text-sm text-center text-gray-600">This reset link is invalid or expired.</p>
          </div>
          <button onClick={() => navigate('/login')} className="btn-primary w-full">
            Back to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-8">
      <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-sm space-y-6 border border-gray-100">
        <div className="flex flex-col items-center gap-3">
          <img src={logo} alt="DAG Logo" className="h-16 w-16 rounded-2xl shadow-lg border-4 border-primary bg-white" />
          <p className="text-xs uppercase tracking-[0.24em] text-primary font-semibold">Digital Ascension Group LLC</p>
          <h2 className="text-2xl font-bold text-center">Reset Password</h2>
          <p className="text-sm text-center text-gray-600">Enter your new password below.</p>
        </div>

        {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        
        {success ? (
          <div className="text-center">
            <p className="text-green-600 font-semibold">Password reset successful!</p>
            <p className="text-sm text-gray-500 mt-2">Redirecting to login...</p>
          </div>
        ) : (
          <>
            <input
              type="password"
              placeholder="New Password"
              className="input"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <input
              type="password"
              placeholder="Confirm New Password"
              className="input"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            <button
              onClick={handleResetPassword}
              disabled={loading || !newPassword || !confirmPassword}
              className="btn-primary"
            >
              {loading ? "Resetting..." : "Reset Password"}
            </button>
            <button onClick={() => navigate('/login')} className="w-full text-center text-sm text-gray-500 hover:underline">
              Back to Login
            </button>
          </>
        )}
      </div>
    </div>
  );
}
