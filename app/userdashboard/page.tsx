"use client";

import { FaReact } from "react-icons/fa";

type Transaction = {
  id: number;
  type: string;
  amount: number;
  date: string;
};

export default function UserDashboard() {
  // 🔹 Dummy user data
  const user = {
    name: "Sabbir Ahmed",
    balance: 5600,
  };

  // 🔹 Dummy transactions
  const transactions: Transaction[] = [
    { id: 1, type: "Deposit", amount: 3000, date: "2025-08-01" },
    { id: 2, type: "Withdraw", amount: 1500, date: "2025-08-03" },
    { id: 3, type: "Transfer", amount: 1100, date: "2025-08-05" },
  ];

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-8">
        <FaReact className="text-blue-500 text-4xl" />
        <h1 className="text-3xl font-bold">Welcome, {user.name}!</h1>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white shadow-md rounded-lg p-6 border">
          <h2 className="text-lg font-semibold text-gray-600 mb-2">Account Holder</h2>
          <p className="text-xl font-bold">{user.name}</p>
        </div>

        <div className="bg-white shadow-md rounded-lg p-6 border">
          <h2 className="text-lg font-semibold text-gray-600 mb-2">Current Balance</h2>
          <p className="text-xl font-bold text-green-600">${user.balance}</p>
        </div>

        <div className="bg-white shadow-md rounded-lg p-6 border">
          <h2 className="text-lg font-semibold text-gray-600 mb-2">Total Transactions</h2>
          <p className="text-xl font-bold">{transactions.length}</p>
        </div>
      </div>

      {/* Transaction Table */}
      <div className="bg-white shadow-md rounded-lg p-6 border">
        <h2 className="text-2xl font-bold mb-4">Transaction History</h2>
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-3 border">#</th>
              <th className="p-3 border">Type</th>
              <th className="p-3 border">Amount</th>
              <th className="p-3 border">Date</th>
            </tr>
          </thead>
          <tbody>
            {transactions.length > 0 ? (
              transactions.map((txn, index) => (
                <tr key={txn.id} className="hover:bg-gray-50">
                  <td className="p-3 border">{index + 1}</td>
                  <td className="p-3 border">{txn.type}</td>
                  <td className="p-3 border">${txn.amount}</td>
                  <td className="p-3 border">{txn.date}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="p-3 border text-center">No transactions found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
