"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/contexts/UserContext";

export default function LoginPage() {
  const { setUser } = useUser();
  const router = useRouter();
  const [number, setNumber] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ number, password, role }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login failed");
        setIsLoading(false);
        return;
      }

      // Get balance from the balance table
    //   const balanceRes = await fetch(`/api/balance?number=${data.user.number}`, {
    //     method: "GET",
    //   });
      
    //   const balanceData = await balanceRes.json();
    //   const balance = balanceData.balance || 0;

      // Save user info to context
      setUser({
        id: data.user.id,
        name: data.user.name,
        number: data.user.number,
        email: data.user.email,
        role: data.user.role,
        password: data.user.password,
      });

      // Redirect based on role
      if (data.user.role === "user") router.push("/userdashboard");
      else if (data.user.role === "admin") router.push("/admindashboard");
      else if (data.user.role === "agent") router.push("/agentdashboard");

    } catch (error) {
      console.error("Login error:", error);
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white p-6 rounded shadow-md w-full max-w-sm"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

        {error && (
          <div className="mb-4 p-2 bg-red-100 text-red-700 rounded text-sm text-center">
            {error}
          </div>
        )}

        <div className="mb-4">
          <label className="block mb-1">Number</label>
          <input
            type="text"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
            className="w-full px-3 py-2 border rounded"
            required
            disabled={isLoading}
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 border rounded"
            required
            disabled={isLoading}
          />
        </div>

        <div className="mb-6">
          <label className="block mb-1">Role</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full px-3 py-2 border rounded"
            disabled={isLoading}
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
            <option value="agent">Agent</option>
          </select>
        </div>

        <button
          type="submit"
          className={`w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
          disabled={isLoading}
        >
          {isLoading ? 'Logging in...' : 'Login'}
        </button>

        <div className="mt-4 text-center text-sm">
          <p>Don't have an account? <a href="/register" className="text-blue-500 hover:underline">Register here</a></p>
        </div>
      </form>
    </div>
  );
}
