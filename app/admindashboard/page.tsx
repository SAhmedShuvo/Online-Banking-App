'use client';

import { FaUsers, FaMoneyBillWave, FaExchangeAlt } from 'react-icons/fa';
import { useEffect, useState } from 'react';
import { useUser } from '@/contexts/UserContext';

export default function AdminDashboardPage() {
  const { user } = useUser();

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalAgents: 0,
    totalTransactions: 0,
  });

  // Fetch stats from your API (you need to implement this API)
  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch('/api/adminstats');
        if (res.ok) {
          const data = await res.json();
          setStats({
            totalUsers: data.totalUsers || 0,
            totalAgents: data.totalAgents || 0,
            totalTransactions: data.totalTransactions || 0,
          });
        }
      } catch (error) {
        console.error('Failed to fetch admin stats:', error);
      }
    }

    fetchStats();
  }, []);

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-gray-600">Welcome, {user?.name || 'Admin'}!</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white shadow-md rounded-lg p-6 border flex items-center">
          <FaUsers className="text-blue-500 text-3xl mr-4" />
          <div>
            <h2 className="text-lg font-semibold text-gray-600">Total Users</h2>
            <p className="text-2xl font-bold">{stats.totalUsers}</p>
          </div>
        </div>

        <div className="bg-white shadow-md rounded-lg p-6 border flex items-center">
          <FaUsers className="text-yellow-500 text-3xl mr-4" />
          <div>
            <h2 className="text-lg font-semibold text-gray-600">Total Agents</h2>
            <p className="text-2xl font-bold">{stats.totalAgents}</p>
          </div>
        </div>

        <div className="bg-white shadow-md rounded-lg p-6 border flex items-center">
          <FaExchangeAlt className="text-purple-500 text-3xl mr-4" />
          <div>
            <h2 className="text-lg font-semibold text-gray-600">Total Transactions</h2>
            <p className="text-2xl font-bold">{stats.totalTransactions}</p>
          </div>
        </div>
      </div>

      {/* User Management Table - to be implemented when you fetch user list */}
      <div className="bg-white shadow-md rounded-lg p-6 border">
        <h2 className="text-2xl font-bold mb-4">User Management</h2>
        <p className="text-gray-500">User list will be shown here.</p>
      </div>
    </div>
  );
}
