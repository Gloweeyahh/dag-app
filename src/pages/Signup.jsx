
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../utils/api";
import logo from '../assets/favicon.png';

export default function Signup() {
  const navigate = useNavigate();

  const [email, setEmail] = useState(localStorage.getItem("userEmail") || "");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const verifySession = async () => {
      try {
        await API.get("/verify-token");
        navigate("/dashboard");
      } catch {
        // stay on signup if token is invalid
      }
    };

    verifySession();
  }, [navigate]);

  const handleSignup = async () => {
    setError("");
    try {
      setLoading(true);

      const normalizedEmail = email.trim().toLowerCase();
      await API.post("/signup", {
        email: normalizedEmail,
        password,
      });

      const res = await API.post("/login", {
        email: normalizedEmail,
        password,
      });

      const userData = {
        ...res.data.user,
        email: normalizedEmail,
      };

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userEmail", normalizedEmail);
      localStorage.setItem("userData", JSON.stringify(userData));

      navigate("/info");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-10 bg-background dark:bg-darkbg transition-colors">
      {/* Logo */}
      <div className="mb-10 flex flex-col items-center">
        <img
          src={logo}
          alt="DAG Logo"
          className="h-16 w-16 rounded-xl shadow-lg border-4 border-primary bg-white dark:bg-darkcard"
        />
        <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">Create Your Account</h1>
        <p className="mt-2 text-base text-gray-600 dark:text-muted font-medium text-center">Get started with a quick sign-up so we can save your progress.</p>
      </div>

      <div className="w-full max-w-md bg-card dark:bg-darkcard p-8 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 space-y-6">
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        <div className="space-y-4">
          <label className="block text-gray-700 dark:text-white font-semibold">Email</label>
          <input
            type="email"
            className="input"
            placeholder="Enter your email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            autoComplete="email"
          />
        </div>
        <div className="space-y-4">
          <label className="block text-gray-700 dark:text-white font-semibold">Password</label>
          <input
            type="password"
            className="input"
            placeholder="Create a password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            autoComplete="new-password"
          />
        </div>
        <button
          type="button"
          className="mt-4 w-full bg-primary hover:bg-blue-700 text-white py-3 rounded-xl font-semibold text-lg shadow-md transition disabled:opacity-60"
          onClick={handleSignup}
          disabled={loading || !email || !password}
        >
          {loading ? 'Creating Account...' : 'Sign Up'}
        </button>
        <p className="text-center text-sm text-gray-500 dark:text-muted mt-4">
          Already have an account?{' '}
          <span className="text-primary cursor-pointer hover:underline" onClick={() => navigate('/login')}>Log in</span>
        </p>
      </div>
    </div>
  );
}
