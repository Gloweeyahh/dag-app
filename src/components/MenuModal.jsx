import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/theme-context";

export default function MenuModal({ close }) {
  const navigate = useNavigate();
  const { setTheme } = useContext(ThemeContext);

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-start pt-20 animate-fadeIn z-50" onClick={close}>
      <div className="bg-white dark:bg-darkcard w-[90%] max-w-md rounded-2xl p-6 space-y-5 shadow-xl border border-gray-100 dark:border-gray-700" onClick={e => e.stopPropagation()}>
        <div className="space-y-2">
          <p onClick={() => { navigate('/dashboard'); close(); }} className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 p-3 rounded-lg font-medium text-gray-800 dark:text-white transition">
            Home
          </p>
          <p onClick={() => { navigate('/profile'); close(); }} className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 p-3 rounded-lg font-medium text-gray-800 dark:text-white transition">
            Profile
          </p>
        </div>
        <button className="w-full bg-primary hover:bg-blue-700 text-white py-3 rounded-lg font-medium shadow-md transition">
          DAG Trading ↗
        </button>
        <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
          <p className="text-sm text-gray-500 dark:text-muted mb-2">Theme</p>
          <div className="flex gap-2 mt-2">
            <button onClick={() => setTheme('light')} className="border px-3 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-800 dark:text-white transition">Light</button>
            <button onClick={() => setTheme('dark')} className="border px-3 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-800 dark:text-white transition">Dark</button>
            <button onClick={() => setTheme('system')} className="border px-3 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-800 dark:text-white transition">System</button>
          </div>
        </div>
        <p
          onClick={logout}
          className="text-red-500 cursor-pointer border-t border-gray-200 dark:border-gray-700 pt-4 hover:bg-red-50 dark:hover:bg-red-900 p-3 rounded-lg font-medium transition"
        >
          Logout
        </p>
      </div>
    </div>
  );
}