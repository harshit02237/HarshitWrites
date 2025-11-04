"use client";
import React, { useEffect, useState } from "react";

type Shayari = {
  id: string;
  poet?: string;
  body: string;
  createdAt: string;
};

const KEY = "harshit:shayari";

function loadAll(): Shayari[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Shayari[]) : [];
  } catch {
    return [];
  }
}

export default function Shayari() {
  const [items, setItems] = useState<Shayari[]>(() => (typeof window !== "undefined" ? loadAll() : []));
  const [poet, setPoet] = useState("");
  const [body, setBody] = useState("");

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(items));
  }, [items]);

  function add() {
    if (!body.trim()) return;
    const s: Shayari = { id: String(Date.now()), poet: poet.trim() || undefined, body: body.trim(), createdAt: new Date().toISOString() };
    setItems((p) => [s, ...p]);
    setPoet("");
    setBody("");
  }

  function remove(id: string) {
    setItems((p) => p.filter((x) => x.id !== id));
  }

  return (
    <div className="max-w-3xl mx-auto mt-8">
      <h1 className="text-3xl sm:text-4xl font-serif font-bold mb-4 tracking-tight ls-wide">Shayari Corner 💖</h1>

      <div className="mb-4">
        <input className="w-full p-3 border border-transparent bg-white/6 rounded mb-2 text-white placeholder:text-white/70" placeholder="Poet (optional)" value={poet} onChange={(e) => setPoet(e.target.value)} />
        <textarea className="w-full p-3 border border-transparent bg-white/6 rounded text-white" rows={4} placeholder="Write your Shayari..." value={body} onChange={(e) => setBody(e.target.value)} />
        <div className="mt-2">
          <button onClick={add} className="btn-gradient px-4 py-2 rounded">
            Add Shayari
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {items.length === 0 && <p className="text-white/70">No shayari yet. Share your feelings.</p>}
        {items.map((s) => (
          <div key={s.id} className="p-3 border rounded bg-white/6 card">
            <div className="flex justify-between items-center">
              <div>
                <div className="font-medium text-white">{s.poet ?? "Anonymous"}</div>
                <small className="text-xs text-white/60">{new Date(s.createdAt).toLocaleString()}</small>
              </div>
              <button onClick={() => remove(s.id)} className="text-amber-400 text-sm">
                Delete
              </button>
            </div>
            <p className="mt-2 whitespace-pre-wrap text-white/95">{s.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
