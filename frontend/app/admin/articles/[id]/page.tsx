"use client";

import { useEffect, useState } from "react";

export default function EditArticle({ params }: any) {
  const { id } = params;
  const [form, setForm] = useState<any>(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/articles/${id}`, {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((res) => setForm(res.data));
  }, [id]);

  if (!form) return <p>Loading...</p>;

  const submit = async () => {
    await fetch(`http://localhost:5000/api/articles/${id}`, {
      method: "PUT",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    alert("Updated ✅");
  };

  return (
    <div>
      <h1>Edit Article</h1>

      <input
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />

      <textarea
        value={form.summary}
        onChange={(e) => setForm({ ...form, summary: e.target.value })}
      />

      <textarea
        value={form.content}
        rows={8}
        onChange={(e) => setForm({ ...form, content: e.target.value })}
      />

      <label>
        <input
          type="checkbox"
          checked={form.isPublished}
          onChange={(e) =>
            setForm({ ...form, isPublished: e.target.checked })
          }
        />
        Published
      </label>

      <br />
      <button onClick={submit}>Save</button>
    </div>
  );
}
