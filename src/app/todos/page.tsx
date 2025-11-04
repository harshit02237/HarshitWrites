"use client";
import React, { useEffect, useState } from "react";

type Todo = {
  id: string;
  text: string;
  done: boolean;
  createdAt: string;
};

const TODOS_KEY = "harshit:todos";

function loadTodos(): Todo[] {
  try {
    const raw = localStorage.getItem(TODOS_KEY);
    return raw ? (JSON.parse(raw) as Todo[]) : [];
  } catch {
    return [];
  }
}

export default function Todos() {
  const [todos, setTodos] = useState<Todo[]>(() => (typeof window !== "undefined" ? loadTodos() : []));
  const [text, setText] = useState("");

  useEffect(() => {
    localStorage.setItem(TODOS_KEY, JSON.stringify(todos));
  }, [todos]);

  function add() {
    if (!text.trim()) return;
    const t: Todo = { id: String(Date.now()), text: text.trim(), done: false, createdAt: new Date().toISOString() };
    setTodos((s) => [t, ...s]);
    setText("");
  }

  function toggle(id: string) {
    setTodos((s) => s.map((x) => (x.id === id ? { ...x, done: !x.done } : x)));
  }

  function remove(id: string) {
    setTodos((s) => s.filter((x) => x.id !== id));
  }

  return (
    <div className="max-w-3xl mx-auto mt-8">
      <h1 className="text-3xl sm:text-4xl font-serif font-bold mb-4 tracking-tight ls-wide">To-Dos ✅</h1>

      <div className="flex gap-2 mb-4">
        <input
          className="flex-1 p-3 border border-transparent bg-white/6 rounded text-white placeholder:text-white/70"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a new task"
          onKeyDown={(e) => e.key === "Enter" && add()}
        />
        <button onClick={add} className="btn-gradient px-4 py-2 rounded">
          Add
        </button>
      </div>

      <ul className="space-y-3">
        {todos.length === 0 && <li className="text-white/70">No tasks yet — add one above.</li>}
        {todos.map((t) => (
          <li key={t.id} className="flex items-center justify-between p-3 border rounded bg-white/6 card">
            <label className="flex items-center gap-3">
              <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} />
              <span className={`${t.done ? "line-through text-white/60" : ""}`}>{t.text}</span>
            </label>
            <div className="flex items-center gap-3">
              <small className="text-xs text-white/60">{new Date(t.createdAt).toLocaleString()}</small>
              <button onClick={() => remove(t.id)} className="text-amber-400 text-sm">
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
