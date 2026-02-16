import Link from "next/link";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-4 py-12 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-0 -left-40 w-80 h-80 bg-indigo-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-soft"></div>
      <div className="absolute top-40 -right-40 w-80 h-80 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-soft" style={{ animationDelay: "1s" }}></div>
      <div className="absolute -bottom-40 left-1/2 transform -translate-x-1/2 w-80 h-80 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-soft" style={{ animationDelay: "2s" }}></div>

      <div className="max-w-4xl w-full text-center animate-fadeInUp relative z-10">
        {/* Logo/Icon */}
        <div className="mb-8 text-8xl animate-float">📚</div>

        {/* Main heading */}
        <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
          <span className="text-gradient">Personal Notes</span>
          <br />
          <span className="text-slate-300 text-5xl md:text-6xl">&</span>
          <br />
          <span className="text-gradient-green">Bookmark Manager</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed">
          Organize your thoughts, save your favorite links, and unlock your creative potential with our beautiful note-taking and bookmark management platform.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col md:flex-row gap-8 justify-center mb-24 w-full max-w-3xl mx-auto">
          <Link
            href="/notes"
            className="btn-primary flex-1 flex items-center justify-center gap-4 text-xl md:text-2xl px-10 py-6 md:py-8 relative group"
          >
            <span className="text-4xl md:text-5xl group-hover:animate-float">📝</span>
            <span>My Notes</span>
          </Link>

          <Link
            href="/bookmarks"
            className="btn-secondary flex-1 flex items-center justify-center gap-4 text-xl md:text-2xl px-10 py-6 md:py-8 relative group"
          >
            <span className="text-4xl md:text-5xl group-hover:animate-float">🔗</span>
            <span>My Bookmarks</span>
          </Link>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          {[
            { icon: "✨", title: "Rich Notes", desc: "Add tags and organize your thoughts effortlessly with a beautiful, responsive interface" },
            { icon: "🎯", title: "Smart Bookmarks", desc: "Save and manage your favorite links with auto-fetch titles and detailed descriptions" },
            { icon: "🏷️", title: "Easy Organization", desc: "Filter by tags and search across your entire collection instantly" }
          ].map((feature, idx) => (
            <div
              key={idx}
              className="card animate-fadeInUp group hover:shadow-2xl"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="text-6xl mb-4 group-hover:animate-float">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-slate-100 mb-3 group-hover:text-white transition-colors">
                {feature.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-300 transition-colors">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-3 gap-4 md:gap-8">
          {[
            { number: "∞", label: "Notes You Can Create" },
            { number: "∞", label: "Bookmarks To Save" },
            { number: "✓", label: "Completely Free" }
          ].map((stat, idx) => (
            <div key={idx} className="animate-fadeInUp" style={{ animationDelay: `${idx * 0.1 + 0.3}s` }}>
              <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">{stat.number}</div>
              <p className="text-xs md:text-sm text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-32 text-center text-slate-500 text-sm relative z-10">
        <p>Crafted with <span className="text-red-500 text-lg">❤️</span> for organized thinking</p>
        <p className="mt-2 text-xs text-slate-600">Your notes, your bookmarks, your way</p>
      </footer>
    </div>
  );
}
