"use client";

import { useUser } from "@/contexts/UserContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function ProfilePage() {
  const { user, isLoggedIn } = useUser();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [balance, setBalance] = useState<number | null>(null);
  useEffect(() => {
    if (!user?.number) return;

    const fetchBalance = async () => {
      setIsLoading(true);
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
        setIsLoading(false);
      }
    };

    fetchBalance();
  }, [user?.number]);

  // Redirect if not logged in
  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login");
    } else {
      setIsLoading(false);
    }
  }, [isLoggedIn, router]);

  if (isLoading) {
    return (
      <div className="container mx-auto p-4 text-center">
        <p>Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">My Profile</h1>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex items-center justify-center mb-6">
          <div className="w-24 h-24 bg-blue-500 rounded-full flex items-center justify-center text-white text-3xl font-bold">
            {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="mb-4">
            <h2 className="text-sm text-gray-500 font-medium">Full Name</h2>
            <p className="text-lg font-semibold">
              {user?.name || "Not available"}
            </p>
          </div>

          <div className="mb-4">
            <h2 className="text-sm text-gray-500 font-medium">Email Address</h2>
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
              {balance !== null ? `$${balance}` : "Loading..."}
            </p>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <h3 className="text-lg font-semibold mb-2">Account Security</h3>
          <button
            className="bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300 transition"
            onClick={() =>
              alert("Password change functionality would be implemented here")
            }
          >
            Change Password
          </button>
        </div>
      </div>
    </div>
  );
}
