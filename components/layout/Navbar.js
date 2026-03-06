"use client";

import { Menu } from "lucide-react";
import ThemeToggle from "../ThemeToggle";

export default function Navbar({ minimal, sidebarOpen, setSidebarOpen }) {
  return (
    <nav className="w-full border-b bg-white dark:bg-gray-900 dark:text-white">

      <div className="w-full px-6 py-4 flex items-center justify-between">

        {/* Left Section */}
        <div className="flex items-center gap-3">

          {!minimal && (
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-800 transition"
            >
              <Menu size={20} />
            </button>
          )}

          <h1 className="text-lg font-semibold bg-linear-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
            Chakravyuh AI
          </h1>

        </div>

        {/* Right Section */}
        <ThemeToggle />

      </div>

    </nav>
  );
}