import "../styles/globals.css";
import Navbar from "../components/Navbar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HarshitWrites",
  description: "My personal digital diary — Thoughts, To-Dos, Reminders & Shayari",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-b from-gray-900 via-gray-900/90 to-gray-800 text-gray-100 min-h-screen antialiased">
        <Navbar />

        <header className="bg-gradient-to-r from-indigo-600 via-pink-600 to-yellow-500 text-white py-10">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl sm:text-4xl font-extrabold">HarshitWrites</h1>
            <p className="mt-2 text-sm sm:text-base text-white/90">Your personal diary, tasks, reminders and a space for shayari.</p>
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative">
          <div className="bg-white/5 backdrop-blur rounded-lg shadow-lg p-6">{children}</div>
        </main>

        <footer className="mt-12 py-6 text-center text-sm text-white/70">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">© {new Date().getFullYear()} HarshitWrites — Built with ❤️</div>
        </footer>
      </body>
    </html>
  );
}
