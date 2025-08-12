"use client";

import { useState } from "react";

type User = {
  name: string;
  number: string;
  email: string;
  role: string;
  balance: number;
};

type Transaction = {
  type: string;
  receiver: string;
  status: string;
  amount: number;
  // add other fields if needed
};

export default function SearchUserTransaction() {
  const [number, setNumber] = useState("");
  const [user, setUser] = useState<User | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [error, setError] = useState("");
  const [loadingUser, setLoadingUser] = useState(false);
  const [loadingTx, setLoadingTx] = useState(false);

  const handleSearch = async () => {
    setError("");
    setUser(null);
    setTransactions([]);
    if (!number) {
      setError("Please enter a number");
      return;
    }

    try {
      setLoadingUser(true);
      // Fetch user info
      const resUser = await fetch(`/api/searchUser?number=${number}`);
      const dataUser = await resUser.json();

      if (!resUser.ok || !dataUser.success) {
        setError(dataUser.message || "User not found");
        setLoadingUser(false);
        return;
      }
      setUser(dataUser.user);
      setLoadingUser(false);

      // Fetch transactions for that user number
      setLoadingTx(true);
      const resTx = await fetch(`/api/transactions?number=${number}`);
      const dataTx = await resTx.json();

      if (resTx.ok) {
        setTransactions(dataTx.transactions || []);
      } else {
        setError(dataTx.message || "Failed to load transactions");
      }
    } catch (e) {
      setError("Failed to fetch data");
    } finally {
      setLoadingUser(false);
      setLoadingTx(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Search User Transactions</h1>

      <div className="flex space-x-2 mb-4">
        <input
          type="text"
          placeholder="Enter user number"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          className="flex-grow border p-2 rounded"
        />
        <button
          onClick={handleSearch}
          className="bg-blue-600 text-white px-4 rounded"
          disabled={loadingUser || loadingTx}
        >
          {loadingUser || loadingTx ? "Loading..." : "Search"}
        </button>
      </div>

      {error && <p className="text-red-600 mb-4">{error}</p>}

      {user && (
        <>

          {/* Transactions list */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold mb-4">Recent Transactions</h3>

            {loadingTx ? (
              <div className="text-gray-500 text-center py-4">Loading transactions...</div>
            ) : transactions.length > 0 ? (
              <ul className="divide-y divide-gray-200">
                {transactions.map((tx, index) => (
                  <li key={index} className="py-3">
                    <div className="flex justify-between">
                      <span className="font-medium capitalize">{tx.type}</span>
                      <span className="text-sm text-gray-500">{tx.receiver}</span>
                    </div>
                    <div className="flex justify-between mt-1">
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          tx.status === "pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : tx.status === "accepted" || tx.status === "completed"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {tx.status}
                      </span>
                      <span
                        className={`font-semibold ${
                          tx.amount > 0 ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        BDT {Math.abs(tx.amount)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 text-center py-4">No transactions found.</p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
