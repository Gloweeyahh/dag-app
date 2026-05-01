import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from '../assets/favicon.png';

export default function Info() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState("new");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-10 bg-background dark:bg-darkbg transition-colors">
      <div className="mb-10 flex flex-col items-center gap-4">
        <img src={logo} alt="DAG Logo" className="h-16 w-16 rounded-2xl shadow-lg border-4 border-primary bg-white dark:bg-darkcard" />
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white text-center">Choose Your Onboarding Path</h1>
        <p className="max-w-2xl text-center text-base text-gray-600 dark:text-muted">Select the path that matches your next step in the DAG onboarding experience.</p>
      </div>

      <div className="w-full max-w-xl bg-card dark:bg-darkcard rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 p-8 space-y-8">
        {/* Progress Steps */}
        <div className="flex justify-between text-center text-xs mb-6">
          <div className="flex flex-col items-center text-green-600">
            <div className="bg-green-500 text-white w-8 h-8 flex items-center justify-center rounded-full font-bold">✓</div>
            <span className="mt-1 font-semibold">Your Info</span>
          </div>
          <div className="flex flex-col items-center text-blue-600">
            <div className="bg-blue-500 text-white w-8 h-8 flex items-center justify-center rounded-full font-bold">2</div>
            <span className="mt-1 font-semibold">Choose Path</span>
          </div>
          <div className="flex flex-col items-center text-gray-400">
            <div className="bg-gray-200 dark:bg-gray-700 w-8 h-8 flex items-center justify-center rounded-full font-bold">3</div>
            <span className="mt-1 font-semibold">Terms</span>
          </div>
          <div className="flex flex-col items-center text-gray-400">
            <div className="bg-gray-200 dark:bg-gray-700 w-8 h-8 flex items-center justify-center rounded-full font-bold">4</div>
            <span className="mt-1 font-semibold">Payment</span>
          </div>
        </div>
        {/* Content */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">What would you like to do?</h2>
          <p className="text-gray-500 dark:text-muted text-base">Choose how you'd like to get started with DAG.</p>
          {/* Option 1 */}
          <div
            onClick={() => setSelected("new")}
            className={`p-5 rounded-xl border-2 cursor-pointer transition-all ${selected === "new" ? "border-primary bg-blue-50 dark:bg-darkbg/60" : "border-gray-200 dark:border-gray-700 bg-white dark:bg-darkcard"}`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-white ${selected === "new" ? "bg-primary" : "bg-gray-300 dark:bg-gray-700"}`}>1</div>
              <span className="font-semibold text-gray-900 dark:text-white">Start a New Business</span>
            </div>
            <p className="text-sm text-gray-500 dark:text-muted mt-2">Register a new LLC or business entity with DAG.</p>
          </div>
          {/* Option 2 */}
          <div
            onClick={() => setSelected("existing")}
            className={`p-5 rounded-xl border-2 cursor-pointer transition-all ${selected === "existing" ? "border-primary bg-blue-50 dark:bg-darkbg/60" : "border-gray-200 dark:border-gray-700 bg-white dark:bg-darkcard"}`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-white ${selected === "existing" ? "bg-primary" : "bg-gray-300 dark:bg-gray-700"}`}>2</div>
              <span className="font-semibold text-gray-900 dark:text-white">Onboard Existing Business</span>
            </div>
            <p className="text-sm text-gray-500 dark:text-muted mt-2">Connect your existing business to DAG for enhanced features.</p>
          </div>
          <button
            className="mt-6 w-full bg-primary hover:bg-blue-700 text-white py-3 rounded-xl font-semibold text-lg shadow-md transition"
            onClick={() => navigate('/personal')}
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
