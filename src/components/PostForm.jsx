import { useState } from "react";

export default function PostForm({ onAdd }) {
  const [form, setForm] = useState({
    title: "",
    content: "",
    image: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.content) return;

    onAdd({ ...form, author: "Anonymous" });

    setForm({ title: "", content: "", image: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Enter title"
        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <textarea
        name="content"
        value={form.content}
        onChange={handleChange}
        placeholder="Write content..."
        className="w-full px-4 py-2 border rounded-lg h-24 resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <input
        name="image"
        value={form.image}
        onChange={handleChange}
        placeholder="Image URL (optional)"
        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <button
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition"
      >
        ➕ Add Post
      </button>

    </form>
  );
}