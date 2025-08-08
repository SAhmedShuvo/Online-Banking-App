"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/contexts/UserContext";

export default function WithdrawPage() {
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

    // Validate amount
    const withdrawAmount = parseFloat(amount);
    if (isNaN(withdrawAmount) || withdrawAmount <= 0) {
      setStatus("Please enter a valid amount");
      setStatusType("error");
      setIsLoading(false);
      return;
    }

    // Check if user has sufficient balance
    if (user.balance < withdrawAmount) {
      setStatus("Insufficient balance for this withdrawal");
      setStatusType("error");
      setIsLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/withdraw", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          senderNumber: user.number,
          agentNumber,
          amount: withdrawAmount,
          reference,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("Withdraw request sent successfully.");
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
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Withdraw</h1>
      
      {statusType && (
        <div 
          className={`p-4 mb-4 rounded ${statusType === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}
        >
          {status}
        </div>
      )}
      
      <div className="mb-4 p-4 bg-blue-50 rounded">
        <p className="text-sm text-blue-800">
          <strong>Note:</strong> Withdraw requests will be processed with a pending status. An agent will review and process your request.
        </p>
        {user?.balance !== undefined && (
          <p className="mt-2 font-semibold">Available Balance: {user.balance}</p>
        )}
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="agentNumber" className="block text-sm font-medium text-gray-700 mb-1">
            Agent Number
          </label>
          <input
            id="agentNumber"
            type="text"
            value={agentNumber}
            onChange={(e) => setAgentNumber(e.target.value)}
            placeholder="Enter agent number"
            className="w-full p-2 border rounded"
            required
            disabled={isLoading}
          />
        </div>
        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">
            Amount
          </label>
          <input
            id="amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            className="w-full p-2 border rounded"
            required
            disabled={isLoading}
          />
        </div>
        <div>
          <label htmlFor="reference" className="block text-sm font-medium text-gray-700 mb-1">
            Reference (Optional)
          </label>
          <input
            id="reference"
            type="text"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            placeholder="Enter reference"
            className="w-full p-2 border rounded"
            disabled={isLoading}
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 disabled:bg-blue-300"
          disabled={isLoading}
        >
          {isLoading ? "Processing..." : "Send Withdraw Request"}
        </button>
      </form>
    </div>
  );
}
