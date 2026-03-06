"use client";

import Link from "next/link";
import { X, LayoutDashboard, UserPlus, Swords, MessageSquare } from "lucide-react";

export default function Sidebar({ sidebarOpen, setSidebarOpen }) {
  return (
    <aside
      className={`
      fixed top-0 left-0
      h-screen w-64
      bg-gray-900 text-white
      p-6
      border-r border-gray-800
      transition-transform duration-300
      ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}
    >

      {/* Header */}
      <div className="flex items-center justify-between mb-8">

        <h2 className="text-xl font-bold bg-linear-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
          Chakravyuh AI
        </h2>

        

      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-6 text-sm">

        <Link
          href="/dashboard"
          className="flex items-center gap-3 hover:text-blue-400 transition"
        >
          <LayoutDashboard size={18} />
          Dashboard
        </Link>

        <Link
          href="/onboarding"
          className="flex items-center gap-3 hover:text-blue-400 transition"
        >
          <UserPlus size={18} />
          Onboarding
        </Link>

        <Link
          href="/battlecard"
          className="flex items-center gap-3 hover:text-blue-400 transition"
        >
          <Swords size={18} />
          Battle Cards
        </Link>

        <Link
          href="/outreach"
          className="flex items-center gap-3 hover:text-blue-400 transition"
        >
          <MessageSquare size={18} />
          Outreach
        </Link>

      </nav>

    </aside>
  );
}