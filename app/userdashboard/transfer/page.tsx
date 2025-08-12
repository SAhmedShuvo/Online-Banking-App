"use client";

import { useUser } from "@/contexts/UserContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function TransferPage() {
  const { user, isLoggedIn, setUser } = useUser();
  const router = useRouter();
  const [receiverNumber, setReceiverNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [reference, setReference] = useState("");
  const [password, setPassword] = useState(""); // ✅ added
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState<"success" | "error" | "">("");
  const [isLoading, setIsLoading] = useState(false);

  // Redirect if not logged in or wrong role
  useEffect(() => {
    if (!isLoggedIn || user?.role !== "user") {
      router.push("/login");
    }
  }, [isLoggedIn, user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!receiverNumber || !amount || !password) {
      // ✅ check password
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

    if (!user?.number) {
      setStatus("User account information not available");
      setStatusType("error");
      return;
    }

    if (user.balance < numericAmount) {
      setStatus("Insufficient balance for this transfer");
      setStatusType("error");
      return;
    }

    setIsLoading(true);
    setStatus("");
    setStatusType("");

    try {
      const res = await fetch("/api/transfer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          senderNumber: user.number,
          receiverNumber,
          amount: numericAmount,
          reference,
          password, 
        }),
      });

      const data = await res.json();

      if (res.ok) {
        if (user && typeof user.balance === "number") {
          setUser({ ...user, balance: user.balance - numericAmount });
        }
        setStatus("Transfer completed successfully.");
        setStatusType("success");
        setReceiverNumber("");
        setAmount("");
        setReference("");
        setPassword(""); // ✅ reset password
      } else {
        setStatus(data.message || "Something went wrong.");
        setStatusType("error");
      }
    } catch (error) {
      setStatus("Failed to process transfer.");
      setStatusType("error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Transfer Balance</h2>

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

      <div className="mb-4 p-3 bg-blue-50 rounded text-blue-800 text-sm">
        <p>
          <strong>Note:</strong> Transfers are processed instantly. Please
          ensure the receiver account number is correct.
        </p>
        {user?.balance !== undefined && (
          <p className="mt-2 font-semibold">
            Available Balance: {user.balance}
          </p>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="receiverNumber"
            className="block text-sm font-medium mb-1"
          >
            Receiver Account Number
          </label>
          <input
            id="receiverNumber"
            type="text"
            value={receiverNumber}
            onChange={(e) => setReceiverNumber(e.target.value)}
            placeholder="Enter receiver account number"
            className="w-full p-2 border rounded"
            required
            disabled={isLoading}
          />
        </div>

        <div>
          <label htmlFor="amount" className="block text-sm font-medium mb-1">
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
            min="1"
          />
        </div>

        <div>
          <label htmlFor="reference" className="block text-sm font-medium mb-1">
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

        {/* ✅ New Password Field */}
        <div>
          <label htmlFor="password" className="block text-sm font-medium mb-1">
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="w-full p-2 border rounded"
            required
            disabled={isLoading}
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 ${
            isLoading ? "opacity-70 cursor-not-allowed" : ""
          }`}
        >
          {isLoading ? "Processing..." : "Transfer Now"}
        </button>
      </form>
    </div>
  );
}
