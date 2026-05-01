import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import logo from '../assets/favicon.png';

export default function Success() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/dashboard");
    }, 2500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-10">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl border border-gray-100 p-8 text-center">
        <img src={logo} alt="DAG Logo" className="mx-auto h-16 w-16 rounded-2xl shadow-lg border-4 border-primary bg-white mb-6" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful</h2>
        <p className="text-gray-600 mb-6">Your payment has been confirmed and your onboarding is now complete.</p>
        <div className="inline-flex rounded-full bg-green-50 text-green-700 px-4 py-2 text-sm font-semibold">
          Redirecting to Dashboard...
        </div>
      </div>
    </div>
  );
}
