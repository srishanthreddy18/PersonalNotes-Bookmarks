import "@/styles/globals.css";
import Link from "next/link";
import { useRouter } from "next/router";

export default function App({ Component, pageProps }) {
  const router = useRouter();

  const isActive = (path) => {
    return router.pathname === path;
  };

  return (
    <>
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800/50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-2 text-2xl md:text-3xl font-bold hover:scale-105 transition-transform">
            <span className="text-3xl group-hover:animate-float">📚</span>
            <span className="text-gradient">NoteMark</span>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-2 md:gap-8">
            <Link 
              href="/notes" 
              className={`nav-item px-4 py-2 text-sm md:text-base relative ${
                isActive("/notes") 
                  ? "text-indigo-400" 
                  : "text-slate-300"
              }`}
            >
              <span className="flex items-center gap-2">
                <span>📝</span>
                <span>Notes</span>
              </span>
              {isActive("/notes") && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"></div>
              )}
            </Link>

            <Link 
              href="/bookmarks" 
              className={`nav-item px-4 py-2 text-sm md:text-base relative ${
                isActive("/bookmarks") 
                  ? "text-emerald-400" 
                  : "text-slate-300"
              }`}
            >
              <span className="flex items-center gap-2">
                <span>🔗</span>
                <span>Bookmarks</span>
              </span>
              {isActive("/bookmarks") && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"></div>
              )}
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-0">
        <Component {...pageProps} />
      </main>
    </>
  );
}
