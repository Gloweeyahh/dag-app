import { useState } from "react";
import { Menu, MessageSquare } from "lucide-react";
import MenuModal from "./MenuModal";
import logo from '../assets/favicon.png';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="bg-white dark:bg-darkcard shadow-sm px-4 py-3 flex justify-between items-center rounded-b-xl border-b border-gray-100 dark:border-gray-700">
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="DAG Logo"
            className="h-8 w-8 rounded-md border-2 border-primary bg-white dark:bg-darkcard"
          />
          <h1 className="font-semibold text-gray-800 dark:text-white text-lg tracking-tight">
            DAG Onboarding
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition">
            <MessageSquare size={20} className="text-gray-600 dark:text-muted" />
          </button>
          <button onClick={() => setOpen(true)} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition">
            <Menu size={24} className="text-gray-700 dark:text-white" />
          </button>
        </div>
      </nav>
      {open && <MenuModal close={() => setOpen(false)} />}
    </>
  );
}