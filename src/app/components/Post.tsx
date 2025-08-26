"use client";

import { useState } from "react";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
interface post{
  _id: string;
  title: string;
  para: string;
  __v: number;
}

export default function Post() {
  const [title, setTitle] = useState("");
  const [para, setPara] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/postBlog", {
      method: "POST",
      headers: {  
        "Content-Type": "({application/json})",
      },
      body: JSON.stringify({ title, para }),
    });

    const data = await res.json();

    if (res.ok) {
      setMessage("✅ Blog created successfully!");
      setTitle("");
      setPara("");
    } else {
      setMessage("❌ Error: " + data.message);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Create a Blog Post</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="w-full border p-2 rounded"
          required
        />
        <textarea
          value={para}
          onChange={(e) => setPara(e.target.value)}
          placeholder="Paragraph"
          className="w-full border p-2 rounded"
          required
        ></textarea>
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Post Blog
        </button>
      </form>
      {message && <p className="mt-4 text-green-600">{message}</p>}
    </div>
  );
}
