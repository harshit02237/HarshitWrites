"use client";
import React, { useEffect, useState } from "react";

type Reminder = {
  id: string;
  text: string;
  iso: string; // ISO datetime
  notified?: boolean;
};

const REM_KEY = "harshit:reminders";

function loadRem(): Reminder[] {
  try {
    const raw = localStorage.getItem(REM_KEY);
    return raw ? (JSON.parse(raw) as Reminder[]) : [];
  } catch {
    return [];
  }
}

export default function Reminders() {
  const [items, setItems] = useState<Reminder[]>(() => (typeof window !== "undefined" ? loadRem() : []));
  const [text, setText] = useState("");
  const [iso, setIso] = useState("");

  useEffect(() => {
    localStorage.setItem(REM_KEY, JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    // Request notification permission once
    if (typeof Notification !== "undefined" && Notification.permission === "default") {
      Notification.requestPermission().catch(() => {});
    }

    const id = setInterval(() => {
      const now = Date.now();
      setItems((prev) => {
        const next = prev.map((r) => {
          if (!r.notified && new Date(r.iso).getTime() <= now) {
            try {
              if (typeof Notification !== "undefined" && Notification.permission === "granted") {
                new Notification("Reminder", { body: r.text });
              } else {
                // fallback
                alert(`Reminder: ${r.text}`);
              }
            } catch {
              // ignore
            }
            return { ...r, notified: true };
          }
          return r;
        });
        return next;
      });
    }, 5000);

    return () => clearInterval(id);
  }, []);

  function add() {
    if (!text.trim() || !iso) return;
    const r: Reminder = { id: String(Date.now()), text: text.trim(), iso, notified: false };
    setItems((s) => [r, ...s]);
    setText("");
    setIso("");
  }

  function remove(id: string) {
    setItems((s) => s.filter((x) => x.id !== id));
  }

  return (
    <div className="max-w-3xl mx-auto mt-8">
      <h1 className="text-3xl sm:text-4xl font-serif font-bold mb-4 tracking-tight ls-wide">Reminders ⏰</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-4">
        <input className="p-3 border border-transparent bg-white/6 rounded md:col-span-2 text-white placeholder:text-white/70" placeholder="Reminder text" value={text} onChange={(e) => setText(e.target.value)} />
        <input className="p-3 border border-transparent bg-white/6 rounded text-white" type="datetime-local" value={iso} onChange={(e) => setIso(e.target.value)} />
      </div>
      <div className="mb-6">
        <button onClick={add} className="btn-gradient px-4 py-2 rounded">
          Add Reminder
        </button>
      </div>

      <ul className="space-y-3">
        {items.length === 0 && <li className="text-white/70">No reminders yet.</li>}
        {items.map((r) => (
          <li key={r.id} className="p-3 border rounded bg-white/6 card flex justify-between items-center">
            <div>
              <div className="font-medium text-white">{r.text}</div>
              <div className="text-sm text-white/60">{new Date(r.iso).toLocaleString()}</div>
            </div>
            <div className="flex items-center gap-3">
              {r.notified && <span className="text-xs text-amber-400">Notified</span>}
              <button onClick={() => remove(r.id)} className="text-amber-400 text-sm">
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
