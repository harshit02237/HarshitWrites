"use client";
import React, { useEffect, useState } from "react";

type Entry = {
  id: string;
  title: string;
  content: string;
  date: string; // ISO
};

const STORAGE_KEY = "harshit:diary";

function loadEntries(): Entry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Entry[]) : [];
  } catch {
    return [];
  }
}

function saveEntries(items: Entry[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export default function Diary() {
  const [entries, setEntries] = useState<Entry[]>(() =>
    typeof window !== "undefined" ? loadEntries() : []
  );
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    saveEntries(entries);
  }, [entries]);

  function addEntry(e?: React.FormEvent) {
    e?.preventDefault();
    if (!title.trim() && !content.trim()) return;
    const entry: Entry = {
      id: String(Date.now()),
      title: title.trim() || new Date().toLocaleDateString(),
      content: content.trim(),
      date: new Date().toISOString(),
    };
    setEntries((s) => [entry, ...s]);
    setTitle("");
    setContent("");
  }

  function removeEntry(id: string) {
    setEntries((s) => s.filter((x) => x.id !== id));
  }

  return (
    <div className="max-w-3xl mx-auto mt-8">
      <h1 className="text-3xl sm:text-4xl font-serif font-bold mb-4 tracking-tight ls-wide">Dear Diary 📝</h1>

      <form onSubmit={addEntry} className="space-y-3 mb-6">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title (optional)"
          className="w-full p-3 border border-transparent bg-white/6 rounded text-white placeholder:text-white/70"
        />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your thoughts..."
          rows={6}
          className="w-full p-3 border border-transparent bg-white/6 rounded text-white placeholder:text-white/70"
        />
        <div className="flex gap-2">
          <button
            type="submit"
            className="btn-gradient px-4 py-2 rounded hover:opacity-95"
          >
            Add Entry
          </button>
          <button
            type="button"
            onClick={() => {
              setTitle("");
              setContent("");
            }}
            className="px-4 py-2 border border-white/10 rounded text-white/90"
          >
            Clear
          </button>
        </div>
      </form>

      <section className="space-y-4">
        {entries.length === 0 && (
          <p className="text-gray-600">No diary entries yet. Start writing!</p>
        )}

        {entries.map((entry) => (
          <article key={entry.id} className="p-4 border rounded bg-white/6 card">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-lg font-semibold">{entry.title}</h2>
                <time className="text-sm text-gray-500">
                  {new Date(entry.date).toLocaleString()}
                </time>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => navigator.clipboard?.writeText(`${entry.title}\n\n${entry.content}`)}
                  className="text-sm text-gray-600 hover:text-gray-800"
                >
                  Copy
                </button>
                <button
                  onClick={() => removeEntry(entry.id)}
                  className="text-sm text-red-600 hover:underline"
                >
                  Delete
                </button>
              </div>
            </div>
            {entry.content && <p className="mt-3 text-gray-800 whitespace-pre-wrap">{entry.content}</p>}
          </article>
        ))}
      </section>
    </div>
  );
}
