"use client";

import { useState } from "react";

export default function TransferPage() {
  const [receiverAccount, setReceiverAccount] = useState("");
  const [amount, setAmount] = useState("");
  const [reference, setReference] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/transfer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ receiverAccount, amount, reference }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("Balance transferred successfully.");
        setReceiverAccount("");
        setAmount("");
        setReference("");
      } else {
        setStatus(data.message || "Something went wrong.");
      }
    } catch (err) {
      setStatus("Failed to send transfer request.");
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Transfer Balance</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Receiver Account Number */}
        <input
          type="text"
          placeholder="Receiver Account Number"
          className="w-full border p-2 rounded"
          value={receiverAccount}
          onChange={(e) => setReceiverAccount(e.target.value)}
          required
        />

        {/* Amount */}
        <input
          type="number"
          placeholder="Amount"
          className="w-full border p-2 rounded"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />

        {/* Reference */}
        <input
          type="text"
          placeholder="Reference"
          className="w-full border p-2 rounded"
          value={reference}
          onChange={(e) => setReference(e.target.value)}
          required
        />

        {/* Submit */}
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Transfer Now
        </button>
      </form>

      {/* Status Message */}
      {status && <p className="mt-4 text-sm text-green-600">{status}</p>}
    </div>
  );
}
