'use client';

import { FaUsers, FaMoneyBillWave, FaExchangeAlt } from 'react-icons/fa';

export default function AdminDashboardPage() {
  // Dummy admin user
  const user = {
    name: 'Admin Sabbir',
    role: 'admin',
  };

  // Dummy stats
  const stats = {
    totalUsers: 15,
    totalBalance: 125000,
    totalTransactions: 47,
  };

  // Dummy user list
  const users = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'user', balance: 5000 },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'user', balance: 7500 },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com', role: 'agent', balance: 12000 },
    { id: 4, name: 'Sarah Williams', email: 'sarah@example.com', role: 'user', balance: 3200 },
  ];

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-gray-600">Welcome, {user.name}!</p>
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
          <FaMoneyBillWave className="text-green-500 text-3xl mr-4" />
          <div>
            <h2 className="text-lg font-semibold text-gray-600">Total Balance</h2>
            <p className="text-2xl font-bold">${stats.totalBalance.toLocaleString()}</p>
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

      {/* Users Table */}
      <div className="bg-white shadow-md rounded-lg p-6 border">
        <h2 className="text-2xl font-bold mb-4">User Management</h2>
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-3 border">ID</th>
              <th className="p-3 border">Name</th>
              <th className="p-3 border">Email</th>
              <th className="p-3 border">Role</th>
              <th className="p-3 border">Balance</th>
              <th className="p-3 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="p-3 border">{user.id}</td>
                <td className="p-3 border">{user.name}</td>
                <td className="p-3 border">{user.email}</td>
                <td className="p-3 border">
                  <span
                    className={`px-2 py-1 rounded text-xs ${
                      user.role === 'admin'
                        ? 'bg-red-100 text-red-800'
                        : user.role === 'agent'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-green-100 text-green-800'
                    }`}
                  >
                    {user.role}
                  </span>
                </td>
                <td className="p-3 border">${user.balance.toLocaleString()}</td>
                <td className="p-3 border">
                  <button className="bg-blue-500 text-white px-2 py-1 rounded text-xs mr-2">
                    Edit
                  </button>
                  <button className="bg-red-500 text-white px-2 py-1 rounded text-xs">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
