
import { useNavigate } from "react-router-dom";
import logo from '../assets/favicon.png';
import Navbar from "../components/Navbar";

export default function Home() {
  const navigate = useNavigate();

return (
    <div className="min-h-screen flex flex-col bg-background dark:bg-darkbg transition-colors">
      {/* Navbar at top */}
      <div className="w-full">
        <Navbar />
      </div>
      
      {/* Main content centered */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-10">
        {/* Logo */}
        <div className="mb-10 flex flex-col items-center">
          <img
            src={logo}
            alt="DAG Logo"
            className="h-20 w-20 rounded-2xl shadow-lg border-4 border-primary bg-white dark:bg-darkcard"
          />
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">Welcome to DAG Onboarding</h1>
          <p className="mt-2 text-lg text-gray-600 dark:text-muted font-medium">Start your business journey with DAG. Fast, transparent, and secure onboarding.</p>
        </div>

        {/* Steps Card */}
        <div className="w-full max-w-xl bg-card dark:bg-darkcard rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 p-8 space-y-8">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="bg-primary text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg shadow">
                1
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-lg">Create Your Account</h3>
                <p className="text-sm text-gray-600 dark:text-muted">Sign up quickly to save your progress and access all features.</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-primary text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg shadow">
                2
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-lg">Provide Your Details</h3>
                <p className="text-sm text-gray-600 dark:text-muted">We only ask for what's required to prepare your filing.</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-primary text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg shadow">
                3
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-lg">Submit Payment</h3>
                <p className="text-sm text-gray-600 dark:text-muted">Transparent pricing with no upsells or unexpected add-ons.</p>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <button
              className="w-full bg-primary hover:bg-blue-700 text-white py-3 rounded-xl font-semibold text-lg shadow-md transition"
              onClick={() => navigate('/signup')}
            >
              Sign Up
            </button>
            <button
              className="w-full border-2 border-primary text-primary hover:bg-primary hover:text-white py-3 rounded-xl font-semibold text-lg shadow-md transition"
              onClick={() => navigate('/login')}
            >
              Log In
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-xs text-gray-400">
            © 2026 Digital Ascension Group
          </p>
          <div className="flex gap-4 justify-center mt-2">
            <a href="https://app.digitalascensiongroup.com/llc/terms" className="text-xs text-blue-600 hover:underline">Terms of Service</a>
            <a href="https://app.digitalascensiongroup.com/llc/sms-agreement" className="text-xs text-blue-600 hover:underline">SMS messaging terms</a>
            <a href="https://app.digitalascensiongroup.com/llc/privacy" className="text-xs text-blue-600 hover:underline">Privacy Policy</a>
          </div>
        </div>
      </div>
    </div>
  );
}
