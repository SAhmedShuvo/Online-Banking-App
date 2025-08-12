"use client";

import { useEffect, useState } from "react";
import { useUser } from "@/contexts/UserContext";
import toast from "react-hot-toast";

export default function DepositPage() {
  const { user } = useUser();
  const [receiver, setReceiver] = useState("");
  const [amount, setAmount] = useState("");
  const [reference, setReference] = useState("");
  const [password, setPassword] = useState("");
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [balance, setBalance] = useState<number | null>(null);

  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [modalAction, setModalAction] = useState<null | {
    id: number;
    type: "accept" | "delete";
  }>(null);

  // Fetch balance function extracted for reuse
  const fetchBalance = async () => {
    if (!user?.number) return;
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

  const fetchRequests = async () => {
    if (!user?.number) return;
    try {
      const res = await fetch(`/api/deposit?receiver=${user.number}`);
      const data = await res.json();
      if (data.success) {
        setRequests(data.deposits);
      } else {
        setRequests([]);
      }
    } catch (err) {
      console.error("Error fetching requests:", err);
      setRequests([]);
    }
  };

  useEffect(() => {
    fetchRequests();
    fetchBalance();
  }, [user?.number]);

  const handleDeposit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!receiver || !amount || !reference || !password) {
      toast.error("All fields are required");
      return;
    }
    setLoading(true);

    try {
      const res = await fetch("/api/deposit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sender: user?.number,
          receiver,
          amount: Number(amount),
          reference,
          password,
        }),
      });

      const data = await res.json();
      if (data.success) {
        toast.success("Deposit request created");
        setReceiver("");
        setAmount("");
        setReference("");
        setPassword("");
        await fetchRequests(); // refresh requests
        await fetchBalance();  // refresh balance after deposit
      } else {
        toast.error(data.message || "Failed to create deposit");
      }
    } catch (err) {
      console.error(err);
      toast.error("Error creating deposit");
    } finally {
      setLoading(false);
    }
  };

  const updateRequestStatus = async (
    id: number,
    status: "accepted" | "rejected"
  ) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/deposit/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (data.success) {
        toast.success(`Request ${status}`);
        await fetchRequests(); // refresh requests after update
        await fetchBalance();  // refresh balance after accepting/rejecting
      } else {
        toast.error(data.message || "Failed to update");
      }
    } catch (err) {
      console.error(err);
      toast.error("Error updating request");
    } finally {
      setLoading(false);
      setShowModal(false);
      setModalAction(null);
    }
  };

  return (
    <div className="p-6 relative">
      <div className="bg-blue-50 rounded-lg shadow-md p-6 mb-6">
        <div className="bg-blue-50 rounded-lg">
          <p className="text-lg">Your Balance</p>
          <p className="text-3xl font-bold text-blue-600">
            {balance !== null ? `BDT ${balance}` : "Loading..."}
          </p>
        </div>
      </div>

      {/* Deposit Form */}
      <h2 className="text-xl font-bold mb-4">Make a Deposit</h2>
      <form onSubmit={handleDeposit} className="space-y-4 mb-8">
        <input
          type="text"
          placeholder="Receiver Number"
          value={receiver}
          onChange={(e) => setReceiver(e.target.value)}
          className="border p-2 w-full"
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="border p-2 w-full"
        />
        <input
          type="text"
          placeholder="Reference"
          value={reference}
          onChange={(e) => setReference(e.target.value)}
          className="border p-2 w-full"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border p-2 w-full"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2"
          disabled={loading}
        >
          {loading ? "Processing..." : "Deposit"}
        </button>
      </form>

      {/* Deposit Requests */}
      <h2 className="text-xl font-bold mb-4">Pending Deposit Requests</h2>
      {requests.length === 0 ? (
        <p>No pending requests.</p>
      ) : (
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-2 border">Receiver</th>
              <th className="p-2 border">Amount</th>
              <th className="p-2 border">Reference</th>
              <th className="p-2 border">Date</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((req) => (
              <tr key={req.id}>
                <td className="p-2 border">{req.receiver}</td>
                <td className="p-2 border">{req.amount}</td>
                <td className="p-2 border">{req.reference}</td>
                <td className="p-2 border">
                  {new Date(req.created_at).toLocaleString()}
                </td>
                <td className="p-2 border space-x-2">
                  <button
                    onClick={() => {
                      setModalAction({ id: req.id, type: "accept" });
                      setShowModal(true);
                    }}
                    className="bg-green-500 text-white px-2 py-1"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => {
                      setModalAction({ id: req.id, type: "delete" });
                      setShowModal(true);
                    }}
                    className="bg-red-500 text-white px-2 py-1"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Confirmation Modal */}
      {showModal && modalAction && (
        <div className="fixed inset-0 bg-transparent backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-lg w-80">
            <h3 className="text-lg font-semibold mb-4">
              {modalAction.type === "accept"
                ? "Confirm Accept"
                : "Confirm Delete"}
            </h3>
            <p className="mb-6">
              Are you sure you want to{" "}
              {modalAction.type === "accept" ? "accept" : "delete"} this request?
            </p>
            <div className="flex justify-end space-x-3">
              <button
                className="px-4 py-2 bg-gray-300 rounded"
                onClick={() => setShowModal(false)}
                disabled={loading}
              >
                Cancel
              </button>
              <button
                className={`px-4 py-2 rounded text-white ${
                  modalAction.type === "accept" ? "bg-green-500" : "bg-red-500"
                }`}
                onClick={() =>
                  updateRequestStatus(
                    modalAction.id,
                    modalAction.type === "accept" ? "accepted" : "rejected"
                  )
                }
                disabled={loading}
              >
                {loading ? "Processing..." : "Yes"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
