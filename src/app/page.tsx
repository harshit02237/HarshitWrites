export default function Home() {
  return (
    <section className="text-center mt-14">
      <h1 className="text-4xl sm:text-5xl font-serif font-extrabold mb-3 ls-wide">Welcome to HarshitWrites ✍️</h1>
      <p className="text-white/80 text-lg max-w-2xl mx-auto">Your personal space for thoughts, todos, reminders, and soulful shayari.</p>
      <div className="mt-6 flex items-center justify-center gap-3">
        <a href="/diary" className="btn-gradient px-4 py-2 rounded">Write a Diary</a>
        <a href="/todos" className="px-4 py-2 border border-white/10 rounded text-white/90">Manage To-Dos</a>
      </div>
    </section>
  );
}
