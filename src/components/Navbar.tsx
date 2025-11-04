"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

export default function Navbar() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const ANIM_MS = 300;

  useEffect(() => {
    if (!open && mounted) {
      const t = setTimeout(() => setMounted(false), ANIM_MS + 20);
      return () => clearTimeout(t);
    }
    return;
  }, [open, mounted]);

  const links = [
    { href: "/", label: "Home" },
    { href: "/diary", label: "Diary" },
    { href: "/todos", label: "To-Dos" },
    { href: "/reminders", label: "Reminders" },
    { href: "/shayari", label: "Shayari" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-transparent">
      <div className="backdrop-blur bg-white/5 border-b border-white/6">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <Link href="/" className="flex items-center gap-2">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden className="w-7 h-7">
                  <path d="M3 21l1-7 7-7 7 7 1 7H3z" fill="currentColor" className="text-amber-400/90" />
                  <path d="M7 10l5-5 5 5" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="logo-gradient font-bold text-lg">HarshitWrites</span>
              </Link>
              <span className="hidden sm:inline text-sm text-white/70 ls-wide">— Diary · To‑Dos · Reminders · Shayari</span>
            </div>

            <nav className="hidden md:flex items-center gap-6" aria-label="Primary navigation">
              {links.map(({ href, label }) => {
                const isActive = href === "/" ? pathname === href : pathname.startsWith(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`nav-link ${isActive ? 'active' : ''} text-sm`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {label}
                  </Link>
                );
              })}
            </nav>

            <div className="md:hidden">
              <button
                onClick={() => {
                  if (!mounted) {
                    setMounted(true);
                    // wait a tick so the element mounts and transition can run
                    setTimeout(() => setOpen(true), 10);
                  } else {
                    setOpen((s) => !s);
                  }
                }}
                aria-expanded={open}
                aria-label="Toggle navigation"
                className="p-2 rounded-md text-white/90 hover:bg-white/6 transition">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {open ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile sliding panel (opens right -> left, occupies 70% width) */}
        <div className="md:hidden">
          {/* Overlay */}
          {mounted && (
            <>
              <div
                className={`fixed inset-0 bg-black/50 z-40 transition-opacity ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
                onClick={() => setOpen(false)}
                aria-hidden
              />

              {/* Side panel */}
              <aside
                className={`fixed right-0 top-0 h-full z-50 w-[70%] max-w-md bg-gradient-to-b from-gray-900/95 to-gray-800/95 p-4 transform transition-transform duration-300 ease-in-out ${open ? 'translate-x-0' : 'translate-x-full'}`}
                role="dialog"
                aria-modal="true"
                aria-label="Mobile navigation"
              >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden className="w-6 h-6">
                  <path d="M3 21l1-7 7-7 7 7 1 7H3z" fill="currentColor" className="text-amber-400/90" />
                </svg>
                <span className="logo-gradient font-semibold">Menu</span>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="p-2 rounded text-white/90 hover:bg-white/6">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <nav className="mt-6 flex flex-col gap-4">
              {links.map(({ href, label }) => {
                const isActive = href === "/" ? pathname === href : pathname.startsWith(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setOpen(false)}
                    className={`nav-link ${isActive ? 'active' : ''} block text-lg font-medium`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {label}
                  </Link>
                );
              })}
            </nav>
            </aside>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
