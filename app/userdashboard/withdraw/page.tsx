"use client";

import { useState } from "react";

export default function DepositPage() {
  const [agentNumber, setAgentNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [reference, setReference] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/deposit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ agentNumber, amount, reference }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("Deposit request sent successfully.");
        setAgentNumber("");
        setAmount("");
        setReference("");
      } else {
        setStatus(data.message || "Something went wrong.");
      }
    } catch (err) {
      setStatus("Failed to send request.");
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Send Withdraw Request</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Agent Number"
          className="w-full border p-2 rounded"
          value={agentNumber}
          onChange={(e) => setAgentNumber(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Amount"
          className="w-full border p-2 rounded"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Reference"
          className="w-full border p-2 rounded"
          value={reference}
          onChange={(e) => setReference(e.target.value)}
          required
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Send Request
        </button>
      </form>

      {status && <p className="mt-4 text-sm text-green-600">{status}</p>}
    </div>
  );
}
