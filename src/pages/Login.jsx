import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../utils/api";
import logo from '../assets/favicon.png';

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState(localStorage.getItem("userEmail") || "");
  const [password, setPassword] = useState("");
  const [forgotMode, setForgotMode] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetMessage, setResetMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const checkSession = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        await API.get("/verify-token");
        navigate("/dashboard");
      } catch {
        // Keep the user on login if the token is invalid or expired.
      }
    };

    checkSession();
  }, [navigate]);

const handleLogin = async () => {
    try {
      setLoading(true);
      setError("");

      const normalizedEmail = email.trim().toLowerCase();
      console.log("Frontend login attempt:", { email: normalizedEmail });
      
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

      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    try {
      setResetLoading(true);
      setResetMessage("");
      setError("");

      const res = await API.post("/forgot-password", {
        email: resetEmail,
      });

      setResetMessage(res.data.message || "Check your inbox for reset instructions.");
    } catch (err) {
      setResetMessage(err.response?.data?.message || "Unable to send reset email.");
    } finally {
      setResetLoading(false);
    }
  };

  const handleBackToLogin = () => {
    setForgotMode(false);
    setResetMessage("");
    setResetEmail("");
    setError("");
  };

  const handleGoToSignup = () => {
    navigate('/signup');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-8">

      <div className="bg-card p-8 rounded-3xl shadow-xl w-full max-w-sm space-y-6 border border-gray-100 dark:border-gray-800">
        <div className="flex flex-col items-center gap-3">
          <img src={logo} alt="DAG Logo" className="h-16 w-16 rounded-2xl shadow-lg border-4 border-primary bg-white" />
          <p className="text-xs uppercase tracking-[0.24em] text-primary font-semibold">Digital Ascension Group LLC</p>
          <h2 className="text-3xl font-bold text-center">Welcome Back</h2>
          <p className="text-sm text-center text-gray-600 dark:text-gray-300">Sign in to continue your DAG onboarding and revisit your saved progress.</p>
        </div>

        {forgotMode ? (
          <>
            {resetMessage && <p className="text-green-600 text-sm text-center">{resetMessage}</p>}
            <input
              type="email"
              placeholder="Enter your email"
              className="input"
              value={resetEmail}
              onChange={(e) => setResetEmail(e.target.value)}
            />
            <button
              type="button"
              onClick={handleForgotPassword}
              disabled={resetLoading || !resetEmail}
              className="btn-primary"
            >
              {resetLoading ? "Sending..." : "Send Reset Link"}
            </button>
            <button
              type="button"
              onClick={handleBackToLogin}
              className="w-full border border-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-50 transition"
            >
              Back to Login
            </button>
            <button
              type="button"
              onClick={handleGoToSignup}
              className="w-full text-primary hover:underline mt-2"
            >
              Need a new account? Sign up
            </button>
          </>
        ) : (
          <>
            {error && <p className="text-red-500 text-sm">{error}</p>}

            <input
              type="email"
              placeholder="Email"
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              className="input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              onClick={handleLogin}
              disabled={loading}
              className="btn-primary"
            >
              {loading ? "Logging in..." : "Continue"}
            </button>

            <p className="text-center text-sm text-gray-500">
              <button
                type="button"
                onClick={() => setForgotMode(true)}
                className="text-primary hover:underline"
              >
                Forgot password?
              </button>
            </p>

            <p className="text-center text-sm text-gray-500">
              Don&apos;t have an account?{' '}
              <button
                type="button"
                onClick={() => navigate('/signup')}
                className="text-primary hover:underline"
              >
                Sign up
              </button>
            </p>
          </>
        )}
      </div>
    </div>
  );
}