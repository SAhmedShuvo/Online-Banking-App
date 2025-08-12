"use client";

import { useState } from "react";

type User = {
  name: string;
  number: string;
  email: string;
  role: string;
  balance: number;
};

export default function SearchUser() {
  const [number, setNumber] = useState("");
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    setError("");
    setUser(null);
    if (!number) {
      setError("Please enter a number");
      return;
    }

    try {
      const res = await fetch(`/api/searchUser?number=${number}`);
      const data = await res.json();
      if (res.ok && data.success) {
        setUser(data.user);
      } else {
        setError(data.message || "User not found");
      }
    } catch (e) {
      setError("Failed to fetch user");
    }
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Search User</h1>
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
        >
          Search
        </button>
      </div>

      {error && <p className="text-red-600 mb-4">{error}</p>}

      {user && (
        <div className="container mx-auto p-4">
          <h1 className="text-2xl font-bold mb-4">Profile Details</h1>

          {/* Increased max width to make the card wider */}
          <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <div className="w-24 h-24 bg-blue-500 rounded-full flex items-center justify-center text-white text-3xl font-bold">
                {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="mb-4">
                <h2 className="text-sm text-gray-500 font-medium">Full Name</h2>
                <p className="text-lg font-semibold">
                  {user.name || "Not available"}
                </p>
              </div>

              <div className="mb-4">
                <h2 className="text-sm text-gray-500 font-medium">
                  Email Address
                </h2>
                <p className="text-lg font-semibold">
                  {user?.email || "Not available"}
                </p>
              </div>

              <div className="mb-4">
                <h2 className="text-sm text-gray-500 font-medium">
                  Account Number
                </h2>
                <p className="text-lg font-semibold">
                  {user?.number || "Not available"}
                </p>
              </div>

              <div className="mb-4">
                <h2 className="text-sm text-gray-500 font-medium">Role</h2>
                <p className="text-lg font-semibold capitalize">
                  {user?.role || "Not available"}
                </p>
              </div>

              <div className="mb-4 md:col-span-2">
                <h2 className="text-sm text-gray-500 font-medium">
                  Current Balance
                </h2>
                <p className="text-2xl font-bold text-blue-600">
                  ${Number(user.balance).toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
