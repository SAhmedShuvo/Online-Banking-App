"use client";

import { useUser } from "@/contexts/UserContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Transaction = {
  type: string;
  sender: string;
  receiver: string;
  amount: number;
  reference?: string;
  status: string;
  created_at: string;
};

export default function UserDashboard() {
  const { user, setUser, isLoggedIn } = useUser();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [error, setError] = useState("");
  console.log(user);

  // Redirect if not logged in
  //   useEffect(() => {
  //     if (!isLoggedIn) {
  //       router.push("/login");
  //     }
  //   }, [isLoggedIn, router]);

  // Fetch transactions
  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        setError("");
        // Fetch real transaction data from API
        const response = await fetch(
          `/api/transactions?number=${user?.number}`
        );
        const data = await response.json();

        if (response.ok && data.success) {
          setTransactions(data.transactions || []);
        
        console.log(data)

          // Update user balance
          if (user) {
            setUser({ ...user, balance: data.balance });
          }
        } else {
          setError(data.message || "Failed to load transactions");
          setTransactions([]);
        }
      } catch (error) {
        console.error("Error fetching transactions:", error);
        setError("An error occurred while fetching transactions");
        setTransactions([]);
      } finally {
        setLoading(false);
      }
    };

    if (isLoggedIn && user?.number) {
      fetchTransactions();
    } else {
      setLoading(false);
    }
  }, [isLoggedIn, user?.number]);

  // Show loading state
  if (loading) {
    return <div className="p-4 text-center">Loading dashboard...</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-2xl font-bold mb-4">
          Welcome, {user?.name || "User"}
        </h2>
        <div className="bg-blue-50 p-4 rounded-lg">
          <p className="text-lg">Your Balance</p>
          <p className="text-3xl font-bold text-blue-600">
            {user?.balance !== undefined ? user.balance : "N/A"}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-bold mb-4">Recent Transactions</h3>

        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
            {error}
          </div>
        )}

        {transactions.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white">
              <thead>
                <tr className="bg-gray-100 text-gray-600 uppercase text-sm leading-normal">
                  <th className="py-3 px-6 text-left">Type</th>
                  <th className="py-3 px-6 text-left">Amount</th>
                  <th className="py-3 px-6 text-left">Details</th>
                  <th className="py-3 px-6 text-left">Date</th>
                  <th className="py-3 px-6 text-left">Status</th>
                </tr>
              </thead>
              <tbody className="text-gray-600 text-sm">
                {transactions.map((transaction, index) => {
                  // Format date
                  const date = new Date(transaction.created_at);
                  const formattedDate = date.toLocaleDateString();

                  // Determine if user is sender or receiver
                  const isSender = transaction.sender === user?.number;
                  const transactionParty = isSender
                    ? transaction.receiver
                    : transaction.sender;
                  const transactionDirection = isSender ? "To" : "From";

                  return (
                    <tr
                      key={index}
                      className="border-b border-gray-200 hover:bg-gray-50"
                    >
                      <td className="py-3 px-6 text-left capitalize">
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${
                            transaction.type === "deposit"
                              ? "bg-green-100 text-green-800"
                              : transaction.type === "withdraw"
                              ? "bg-red-100 text-red-800"
                              : "bg-blue-100 text-blue-800"
                          }`}
                        >
                          {transaction.type}
                        </span>
                      </td>
                      <td className="py-3 px-6 text-left">
                        <span
                          className={
                            isSender ? "text-red-600" : "text-green-600"
                          }
                        >
                          {isSender ? "-" : "+"}
                          {transaction.amount}
                        </span>
                      </td>
                      <td className="py-3 px-6 text-left">
                        {transactionDirection} {transactionParty}
                        {transaction.reference && (
                          <div className="text-xs text-gray-500 mt-1">
                            Ref: {transaction.reference}
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-6 text-left">{formattedDate}</td>
                      <td className="py-3 px-6 text-left">
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${
                            transaction.status === "completed" ||
                            transaction.status === "accepted"
                              ? "bg-green-100 text-green-800"
                              : transaction.status === "pending"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {transaction.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-500 text-center py-4">
            No transactions found.
          </p>
        )}
      </div>
    </div>
  );
}
