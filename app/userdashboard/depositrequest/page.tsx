"use client";

import { useUser } from "@/contexts/UserContext";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DepositRequestPage() {
  const { user, isLoggedIn } = useUser();
  const router = useRouter();
  const [agentNumber, setAgentNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [reference, setReference] = useState("");
  const [status, setStatus] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [statusType, setStatusType] = useState<"success" | "error" | "">("");

  // Redirect if not logged in
  // useEffect(() => {
  //   if (!isLoggedIn || user?.role !== "user") {
  //     router.push("/login");
  //   }
  // }, [isLoggedIn, user, router]);
  //   useEffect(() => {
  //   fetchRequests();
  // }, [user?.number]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agentNumber || !amount) {
      setStatus("All fields are required");
      setStatusType("error");
      return;
    }

    const numericAmount = parseFloat(amount);
    if (isNaN(numericAmount) || numericAmount <= 0) {
      setStatus("Enter a valid positive amount");
      setStatusType("error");
      return;
    }

    setIsLoading(true);
    setStatus("");
    setStatusType("");

    try {
      const res = await fetch("/api/depositrequest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sender: user?.number,
          agentNumber,
          amount: numericAmount,
          reference,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setStatus("Deposit request successfully sent.");
        setStatusType("success");
        setAgentNumber("");
        setAmount("");
        setReference("");
      } else {
        setStatus(data.message || "Failed to create deposit");
        setStatusType("error");
      }
    } catch (err) {
      console.error(err);
      setStatus("Error creating deposit");
      setStatusType("error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Send Deposit Request</h2>

      {status && (
        <div
          className={`mb-4 p-3 rounded ${
            statusType === "success"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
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
          className={`w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 ${
            isLoading ? "opacity-70 cursor-not-allowed" : ""
          }`}
          disabled={isLoading}
        >
          {isLoading ? "Processing..." : "Send Deposit Request"}
        </button>
      </form>

      <div className="mt-6 text-sm text-gray-600">
        <p>
          Note: Your deposit request will be sent to the agent for processing.
          You will be notified once it's approved.
        </p>
      </div>
    </div>
  );
}
