"use client";

import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { useUser } from "@/contexts/UserContext"; // import context

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function AgentDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { logout } = useUser();

  return (
    <div
      className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex bg-gray-50`}
    >
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 text-gray-200 border-r border-gray-700 shadow-sm p-6 flex flex-col">
        <h2 className="text-2xl font-bold mb-8">Agent Panel</h2>
        <nav className="flex flex-col space-y-5 text-lg">
          <Link
            href="/agentdashboard"
            className="hover:text-blue-400 transition-colors"
          >
            Dashboard
          </Link>
          <Link
            href="/agentdashboard/deposit"
            className="hover:text-blue-400 transition-colors"
          >
            Deposit
          </Link>
          <Link
            href="/agentdashboard/withdraw"
            className="hover:text-blue-400 transition-colors"
          >
            Withdraw
          </Link>
          <Link
            href="/agentdashboard/search-user"
            className="hover:text-blue-400 transition-colors"
          >
            Search User
          </Link>

          {/* Logout button */}
          <button
            onClick={logout}
            className="mt-auto text-red-500 hover:text-red-700 transition-colors text-left"
            type="button"
          >
            Logout
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
