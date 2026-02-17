import { useEffect, useState } from "react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function BookmarksPage() {
  const [bookmarks, setBookmarks] = useState([]);
  const [url, setUrl] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTag, setSelectedTag] = useState("");

  const fetchBookmarks = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/bookmarks`);
      const data = await res.json();
      setBookmarks(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchBookmarks();
  }, []);

  const addBookmark = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await fetch(`${API_BASE}/api/bookmarks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url,
          description,
          tags: tags.split(",").map((t) => t.trim()).filter(t => t)
        })
      });

      setUrl("");
      setDescription("");
      setTags("");
      fetchBookmarks();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const deleteBookmark = async (id) => {
    await fetch(`${API_BASE}/api/bookmarks/${id}`, {
      method: "DELETE",
    });
    fetchBookmarks();
  };

  // Filter bookmarks
  const filteredBookmarks = bookmarks.filter(bookmark => {
    const matchesSearch = bookmark.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         bookmark.url?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag = !selectedTag || bookmark.tags?.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  const allTags = [...new Set(bookmarks.flatMap(bookmark => bookmark.tags || []))];

  return (
    <div className="min-h-screen bg-slate-900 relative overflow-hidden pt-8 pb-12">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 -z-0"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 -z-0"></div>

      <div className="max-w-5xl mx-auto px-4 relative z-10">
        
        {/* Header */}
        <div className="mb-12 animate-fadeInUp">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-5xl animate-float">🔗</span>
            <h1 className="text-5xl md:text-6xl font-bold text-gradient">
              My Bookmarks
            </h1>
          </div>
          <p className="text-slate-400 text-lg">
            ⭐ Save and organize your favorite links
          </p>
        </div>

        {/* Add Bookmark Card */}
        <form
          onSubmit={addBookmark}
          className="card animate-fadeInUp mb-10 space-y-4"
        >
          <div className="flex items-center gap-2 mb-6">
            <span className="text-2xl">✨</span>
            <h2 className="text-2xl font-bold text-slate-100">
              Add New Bookmark
            </h2>
          </div>

          <input
            className="input-field"
            type="url"
            placeholder="🔗 Paste your link here..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
          />

          <textarea
            className="input-field resize-none h-24 font-mono"
            placeholder="📝 What's this link about?..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />

          <input
            className="input-field"
            placeholder="🏷️ Tags (comma separated)"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
          />

          <button
            type="submit"
            disabled={loading}
            className="btn-secondary w-full disabled:opacity-50 disabled:cursor-not-allowed text-lg font-semibold"
          >
            {loading ? "💫 Saving..." : "💫 Save Bookmark"}
          </button>
        </form>

        {/* Search and Filter */}
        {bookmarks.length > 0 && (
          <div className="mb-8 space-y-4 animate-slideInLeft">
            <div className="relative">
              <input
                type="text"
                placeholder="🔍 Search bookmarks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
              <span className="absolute left-3 top-3 text-slate-500">🔍</span>
            </div>

            {allTags.length > 0 && (
              <div className="flex gap-2 flex-wrap">
                <button
                  onClick={() => setSelectedTag("")}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    !selectedTag
                      ? "bg-emerald-600 text-white"
                      : "bg-slate-800 text-slate-400 hover:bg-slate-700"
                  }`}
                >
                  All Tags
                </button>
                {allTags.map(tag => (
                  <button
                    key={tag}
                    onClick={() => setSelectedTag(tag)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      selectedTag === tag
                        ? "bg-emerald-600 text-white"
                        : "bg-slate-800 text-slate-400 hover:bg-slate-700"
                    }`}
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Bookmarks Grid */}
        {filteredBookmarks.length === 0 ? (
          <div className="text-center py-20 animate-fadeInUp">
            <div className="text-6xl mb-4">🌐</div>
            <p className="text-slate-400 text-xl">
              {bookmarks.length === 0 
                ? "No bookmarks yet. Start saving your favorite links! 🚀"
                : "No bookmarks found. Try a different search!"}
            </p>
          </div>
        ) : (
          <>
            <div className="mb-4 text-slate-400 text-sm">
              Showing {filteredBookmarks.length} of {bookmarks.length} bookmarks
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBookmarks.map((bookmark, idx) => (
                <div
                  key={bookmark._id}
                  className="card-alt group hover:shadow-2xl relative animate-fadeInUp"
                  style={{ animationDelay: `${idx * 0.05}s` }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-bold text-gradient flex-1 group-hover:text-white transition-colors line-clamp-2">
                      {bookmark.description || "Untitled"}
                    </h3>
                    <button
                      onClick={() => deleteBookmark(bookmark._id)}
                      className="btn-danger opacity-0 group-hover:opacity-100 transition-opacity ml-3 text-xl px-3 py-1 flex-shrink-0"
                      title="Delete bookmark"
                    >
                      ✕
                    </button>
                  </div>

                  <a
                    href={bookmark.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-400 hover:text-emerald-300 text-sm break-all mb-4 block font-mono line-clamp-2"
                  >
                    {bookmark.url}
                  </a>

                  {bookmark.tags?.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {bookmark.tags.map((tag, index) => (
                        <span key={index} className="tag">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <button
                    onClick={() => window.open(bookmark.url, "_blank")}
                    className="btn-secondary w-full mt-4 text-sm font-semibold"
                  >
                    🔗 Visit Link
                  </button>

                  {bookmark.createdAt && (
                    <div className="border-t border-slate-700 pt-3 mt-4 text-xs text-slate-500">
                      📅 {new Date(bookmark.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
