import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../utils/api";

export default function useAuthCheck() {
  const navigate = useNavigate();

  useEffect(() => {
    const check = async () => {
      const token = localStorage.getItem("token");

      // ❌ No token → go to login
      if (!token) {
        navigate("/login");
        return;
      }

      // ❌ Invalid token format
      const parts = token.split(".");
      if (parts.length !== 3) {
        localStorage.clear();
        navigate("/login");
        return;
      }

      // 🔐 Verify with backend
      try {
        await API.get("/verify-token");
      } catch (err) {
        const status = err.response?.status;
        if (status === 401 || status === 403) {
          localStorage.clear();
          navigate("/login");
        } else {
          console.warn("Unable to verify auth token; preserving session until server responds.", err);
        }
      }
    };

    check();
  }, [navigate]);
}