"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import { useUser } from "@/contexts/UserContext";
import { useEffect, useState } from "react";

export default function AgentDashboard() {
  const { user } = useUser();
  const [balance, setBalance] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user?.number) return;

    const fetchBalance = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/balance?number=${user.number}`);
        const data = await res.json();
        if (res.ok && data.balance !== undefined) {
          setBalance(data.balance);
        } else {
          setBalance(null);
        }
      } catch (error) {
        console.error("Error fetching balance:", error);
        setBalance(null);
      } finally {
        setLoading(false);
      }
    };

    fetchBalance();
  }, [user?.number]);

  return (
     <ProtectedRoute>
    <div className="max-w-3xl mx-auto p-6 bg-white rounded shadow mt-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Agent Dashboard</h1>

      <div className="flex justify-center gap-8">
        {/* Agent Name */}
        <div className="bg-blue-100 text-blue-800 rounded-lg p-4 w-48 text-center shadow">
          <p className="text-sm font-semibold uppercase">Agent Name</p>
          <p className="mt-2 text-xl font-medium">{user?.name || "N/A"}</p>
        </div>
        <div className="bg-yellow-100 text-yellow-800 rounded-lg p-4 w-48 text-center shadow">
          <p className="text-sm font-semibold uppercase">Agent Number</p>
          <p className="mt-2 text-xl font-medium">{user?.number || "N/A"}</p>
        </div>

        {/* Agent Balance */}
        <div className="bg-green-100 text-green-800 rounded-lg p-4 w-48 text-center shadow">
          <p className="text-sm font-semibold uppercase">Balance</p>
          <p className="mt-2 text-xl font-medium">
            {loading ? "Loading..." : balance !== null ? balance : "N/A"}
          </p>
        </div>
      </div>
    </div>
    </ProtectedRoute>
  );
}
