"use client";

import { useState } from "react";

export default function Commit() {
  const [name, setName] = useState("");
  const [commit, setCommit] = useState("");
  const [message, setMessage] = useState("");


  
  const handleForm = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/commit",  {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, commit }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("✅ Comment submitted successfully!");
        setName("");
        setCommit("");
      } else {
        setMessage("❌ Error: " + data.message);
      }
    } catch (error) {
      setMessage("❌ Error: Something went wrong.");
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 max-w-md w-full">
        <h2 className="text-center text-3xl font-bold mb-6 text-gray-800">
          💬 Do you like this website?
        </h2>

        <form onSubmit={handleForm} className="space-y-6">
          <div>
            <label className="block text-lg font-semibold mb-2 text-gray-700">
              Name:
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="block text-lg font-semibold mb-2 text-black">
              Your Comment:
            </label>
            <textarea
              value={commit}
              onChange={(e) => setCommit(e.target.value)}
              required
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 font"
              placeholder="Share your thoughts..."
              rows={4}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
          >
            Submit Comment
          </button>
        </form>

        {message && (
          <p className="mt-4 text-center text-lg font-medium text-green-600">
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
