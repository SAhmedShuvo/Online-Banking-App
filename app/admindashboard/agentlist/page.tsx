"use client";

import { useEffect, useState } from "react";

type Agent = {
  name: string;
  email: string;
  number: string;
};

export default function AgentListPage() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // States for editing modal
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editAgent, setEditAgent] = useState<Agent | null>(null);
  const [tempName, setTempName] = useState("");
  const [tempEmail, setTempEmail] = useState("");
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  // States for delete confirmation modal
  const [deleteAgent, setDeleteAgent] = useState<Agent | null>(null);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Fetch agent list
  const fetchAgents = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/agentlist");
      if (!res.ok) throw new Error("Failed to fetch agents");
      const data = await res.json();
      setAgents(data.agents);
    } catch (err: any) {
      setError(err.message || "Unknown error");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchAgents();
  }, []);

  // Open delete confirmation modal
  const confirmDelete = (agent: Agent) => {
    setDeleteAgent(agent);
    setIsDeleteConfirmOpen(true);
  };

  // Delete agent after confirmation
  const handleDelete = async () => {
    if (!deleteAgent) return;
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/agentlist`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ number: deleteAgent.number }),
      });
      if (!res.ok) throw new Error("Failed to delete agent");
      alert("Agent deleted");
      fetchAgents();
    } catch (err: any) {
      alert(err.message || "Unknown error");
    }
    setIsDeleting(false);
    setIsDeleteConfirmOpen(false);
    setDeleteAgent(null);
  };

  // Start editing
  const openEditModal = (agent: Agent) => {
    setEditAgent(agent);
    setTempName(agent.name);
    setTempEmail(agent.email);
    setIsEditModalOpen(true);
  };

  // Save changes
  const confirmEdit = async () => {
    if (!editAgent) return;
    setIsConfirmOpen(false);
    setIsEditModalOpen(false);

    try {
      const res = await fetch(`/api/agentlist`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          number: editAgent.number,
          name: tempName,
          email: tempEmail,
        }),
      });
      if (!res.ok) throw new Error("Failed to update agent");
      alert("Agent updated");
      fetchAgents();
    } catch (err: any) {
      alert(err.message || "Unknown error");
    }
  };

  if (loading) return <p>Loading agents...</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Agent List</h1>
      <table className="w-full border border-gray-300 rounded-lg overflow-hidden shadow-md">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-3 py-2">Name</th>
            <th className="border px-3 py-2">Email</th>
            <th className="border px-3 py-2">Phone Number</th>
            <th className="border px-3 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {agents.length === 0 ? (
            <tr>
              <td colSpan={4} className="text-center py-4">
                No agents found.
              </td>
            </tr>
          ) : (
            agents.map((agent) => (
              <tr key={agent.number} className="hover:bg-gray-50">
                <td className="border px-3 py-2">{agent.name}</td>
                <td className="border px-3 py-2">{agent.email}</td>
                <td className="border px-3 py-2">{agent.number}</td>
                <td className="border px-3 py-2 space-x-2">
                  <button
                    onClick={() => openEditModal(agent)}
                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => confirmDelete(agent)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Edit Modal */}
      {isEditModalOpen && (
        <div
          className="fixed inset-0 flex items-center justify-center z-50"
          style={{
            backgroundColor: "rgba(0,0,0,0.2)",
            backdropFilter: "blur(4px)",
            WebkitBackdropFilter: "blur(4px)",
          }}
        >
          <div className="bg-white p-6 rounded-lg shadow-lg w-96 border">
            <h2 className="text-lg font-bold mb-4">Edit Agent</h2>
            <label className="block mb-2 text-sm font-medium">Name</label>
            <input
              type="text"
              value={tempName}
              onChange={(e) => setTempName(e.target.value)}
              className="border px-3 py-2 w-full rounded mb-3"
            />
            <label className="block mb-2 text-sm font-medium">Email</label>
            <input
              type="email"
              value={tempEmail}
              onChange={(e) => setTempEmail(e.target.value)}
              className="border px-3 py-2 w-full rounded mb-4"
            />
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="bg-gray-300 px-3 py-1 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={() => setIsConfirmOpen(true)}
                className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Update Confirmation Modal */}
      {isConfirmOpen && (
        <div
          className="fixed inset-0 flex items-center justify-center z-50"
          style={{
            backgroundColor: "rgba(0,0,0,0.2)",
            backdropFilter: "blur(4px)",
            WebkitBackdropFilter: "blur(4px)",
          }}
        >
          <div className="bg-white p-6 rounded-lg shadow-lg w-80 border text-center">
            <p className="mb-4">Are you sure you want to update this agent?</p>
            <div className="flex justify-center space-x-3">
              <button
                onClick={() => setIsConfirmOpen(false)}
                className="bg-gray-300 px-3 py-1 rounded hover:bg-gray-400"
              >
                No
              </button>
              <button
                onClick={confirmEdit}
                className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
              >
                Yes, Update
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteConfirmOpen && (
        <div
          className="fixed inset-0 flex items-center justify-center z-50"
          style={{
            backgroundColor: "rgba(0,0,0,0.2)",
            backdropFilter: "blur(4px)",
            WebkitBackdropFilter: "blur(4px)",
          }}
        >
          <div className="bg-white p-6 rounded-lg shadow-lg w-80 border text-center">
            <p className="mb-4">
              Are you sure you want to delete agent <b>{deleteAgent?.name}</b>?
            </p>
            <div className="flex justify-center space-x-3">
              <button
                onClick={() => {
                  setIsDeleteConfirmOpen(false);
                  setDeleteAgent(null);
                }}
                disabled={isDeleting}
                className="bg-gray-300 px-3 py-1 rounded hover:bg-gray-400"
              >
                No
              </button>
              <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 disabled:opacity-50"
              >
                {isDeleting ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
