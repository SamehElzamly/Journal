"use client";

import { useState } from "react";

export default function NewArticle() {
  const [form, setForm] = useState({
    title: "",
    summary: "",
    content: "",
    isPublished: false,
  });

  const submit = async () => {
    await fetch("http://localhost:5000/api/articles", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    alert("Article created ✅");
  };

  return (
    <div>
      <h1>Add Article</h1>

      <input
        placeholder="Title"
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />

      <textarea
        placeholder="Summary"
        onChange={(e) => setForm({ ...form, summary: e.target.value })}
      />

      <textarea
        placeholder="Content"
        rows={8}
        onChange={(e) => setForm({ ...form, content: e.target.value })}
      />

      <label>
        <input
          type="checkbox"
          onChange={(e) =>
            setForm({ ...form, isPublished: e.target.checked })
          }
        />
        Publish
      </label>

      <br />
      <button onClick={submit}>Save</button>
    </div>
  );
}
