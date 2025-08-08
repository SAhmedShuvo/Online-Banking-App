"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/contexts/UserContext";

export default function DepositPage() {
  const { user, isLoggedIn } = useUser();
  const router = useRouter();
  const [agentNumber, setAgentNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [reference, setReference] = useState("");
  const [status, setStatus] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [statusType, setStatusType] = useState<"success" | "error" | "">("");

  // Redirect if not logged in
  useEffect(() => {
    if (!isLoggedIn || user?.role !== "user") {
      router.push("/login");
    }
  }, [isLoggedIn, user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus("");
    setStatusType("");

    if (!user?.number) {
      setStatus("User account information not available");
      setStatusType("error");
      setIsLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/deposit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          senderNumber: user.number,
          agentNumber,
          amount: parseFloat(amount),
          reference,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("Deposit request sent successfully.");
        setStatusType("success");
        setAgentNumber("");
        setAmount("");
        setReference("");
      } else {
        setStatus(data.message || "Something went wrong.");
        setStatusType("error");
      }
    } catch (err) {
      setStatus("Failed to send request.");
      setStatusType("error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Send Deposit Request</h2>

      {status && (
        <div className={`mb-4 p-3 rounded ${statusType === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {status}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Agent Number</label>
          <input
            type="text"
            placeholder="Enter agent account number"
            className="w-full border p-2 rounded"
            value={agentNumber}
            onChange={(e) => setAgentNumber(e.target.value)}
            required
            disabled={isLoading}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Amount</label>
          <input
            type="number"
            placeholder="Enter amount"
            className="w-full border p-2 rounded"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
            disabled={isLoading}
            min="1"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Reference</label>
          <input
            type="text"
            placeholder="Enter reference or note"
            className="w-full border p-2 rounded"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            required
            disabled={isLoading}
          />
        </div>

        <button
          type="submit"
          className={`w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
          disabled={isLoading}
        >
          {isLoading ? 'Processing...' : 'Send Deposit Request'}
        </button>
      </form>

      <div className="mt-6 text-sm text-gray-600">
        <p>Note: Your deposit request will be sent to the agent for processing. You will be notified once it's approved.</p>
      </div>
    </div>
  );
}
