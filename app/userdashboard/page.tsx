"use client";

import { useUser } from "@/contexts/UserContext";
import { Router, useRouter } from "next/router";
import { useEffect, useState } from "react";


export default function UserDashboard() {
  const { user, isLoggedIn } = useUser();
  const [balance, setBalance] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [txLoading, setTxLoading] = useState(false);
  const [txError, setTxError] = useState<string | null>(null);
  // const Router = useRouter();

  // if(isLoggedIn===false) {
  //   Router.push('/');
  // }
  // Fetch balance
  useEffect(() => {
    if (!user?.number) return;

    const fetchBalance = async () => {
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

    fetchBalance();
  }, [user?.number]);

  // Fetch transactions
  useEffect(() => {
    if (!user?.number) return;

    const fetchTransactions = async () => {
      setTxLoading(true);
      try {
        const res = await fetch(`/api/transactions?number=${user.number}`);
        const data = await res.json();
        if (res.ok) {
          setTransactions(data.transactions || []);
        } else {
          setTxError(data.message || "Failed to load transactions");
        }
      } catch (error) {
        console.error("Error fetching transactions:", error);
        setTxError("Something went wrong");
      } finally {
        setTxLoading(false);
      }
    };

    fetchTransactions();
  }, [user?.number]);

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
            {balance !== null ? `BDT ${balance}` : "Loading..."}
          </p>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-bold mb-4">Recent Transactions</h3>

        {txLoading && (
          <div className="text-gray-500 text-center py-4">
            Loading transactions...
          </div>
        )}

        {txError && (
          <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
            {txError}
          </div>
        )}

        {!txLoading && !txError && transactions.length > 0 ? (
          <ul className="divide-y divide-gray-200">
            {transactions.map((tx, index) => {
              const date = new Date(tx.created_at).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              });

              return (
                <li key={index} className="py-3">
                  <div className="flex justify-between">
                    <span className="font-medium capitalize">{tx.type}</span>
                    <span className="text-sm text-gray-500">{tx.receiver}</span>
                  </div>

                  {/* Transaction date */}
                  <div className="text-xs text-gray-400 mt-1">{date}</div>

                  <div className="flex justify-between mt-1">
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        tx.status === "pending"
                          ? "bg-yellow-100 text-yellow-800"
                          : tx.status === "accepted" ||
                            tx.status === "completed"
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
              );
            })}
          </ul>
        ) : (
          !txLoading &&
          !txError && (
            <p className="text-gray-500 text-center py-4">
              No transactions found.
            </p>
          )
        )}
      </div>
    </div>
  );
}
