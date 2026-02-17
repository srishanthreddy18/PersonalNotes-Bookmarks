import { useEffect, useState } from "react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTag, setSelectedTag] = useState("");

  const fetchNotes = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/notes`);
      const data = await res.json();
      setNotes(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const addNote = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await fetch(`${API_BASE}/api/notes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          content,
          tags: tags.split(",").map((t) => t.trim()).filter(t => t)
        })
      });

      setTitle("");
      setContent("");
      setTags("");
      fetchNotes();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const deleteNote = async (id) => {
    await fetch(`${API_BASE}/api/notes/${id}`, {
      method: "DELETE",
    });
    fetchNotes();
  };

  // Filter notes
  const filteredNotes = notes.filter(note => {
    const matchesSearch = note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         note.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag = !selectedTag || note.tags?.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  const allTags = [...new Set(notes.flatMap(note => note.tags || []))];

  return (
    <div className="min-h-screen bg-slate-900 relative overflow-hidden pt-8 pb-12">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 -z-0"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 -z-0"></div>

      <div className="max-w-5xl mx-auto px-4 relative z-10">
        
        {/* Header */}
        <div className="mb-12 animate-fadeInUp">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-5xl animate-float">📝</span>
            <h1 className="text-5xl md:text-6xl font-bold text-gradient">
              My Notes
            </h1>
          </div>
          <p className="text-slate-400 text-lg">
            ✨ Capture your thoughts and ideas
          </p>
        </div>

        {/* Add Note Card */}
        <form
          onSubmit={addNote}
          className="card animate-fadeInUp mb-10 space-y-4"
        >
          <div className="flex items-center gap-2 mb-6">
            <span className="text-2xl">✨</span>
            <h2 className="text-2xl font-bold text-slate-100">
              Create New Note
            </h2>
          </div>

          <input
            className="input-field"
            placeholder="✏️ Note title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <textarea
            className="input-field resize-none h-40 font-mono"
            placeholder="💭 Write your thoughts here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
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
            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed text-lg font-semibold"
          >
            {loading ? "💾 Saving..." : "💾 Save Note"}
          </button>
        </form>

        {/* Search and Filter */}
        {notes.length > 0 && (
          <div className="mb-8 grid md:grid-cols-2 gap-4 animate-slideInLeft">
            <div className="relative">
              <input
                type="text"
                placeholder="🔍 Search notes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
              <span className="absolute left-3 top-3 text-slate-500">🔍</span>
            </div>

            {allTags.length > 0 && (
              <div className="flex gap-2 flex-wrap items-center">
                <button
                  onClick={() => setSelectedTag("")}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    !selectedTag
                      ? "bg-indigo-600 text-white"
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
                        ? "bg-indigo-600 text-white"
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

        {/* Notes List */}
        {filteredNotes.length === 0 ? (
          <div className="text-center py-20 animate-fadeInUp">
            <div className="text-6xl mb-4">📭</div>
            <p className="text-slate-400 text-xl">
              {notes.length === 0 
                ? "No notes yet. Start writing your first note! ✨"
                : "No notes found. Try a different search!"}
            </p>
          </div>
        ) : (
          <>
            <div className="mb-4 text-slate-400 text-sm">
              Showing {filteredNotes.length} of {notes.length} notes
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {filteredNotes.map((note, idx) => (
                <div
                  key={note._id}
                  className="card-alt group hover:shadow-2xl relative animate-fadeInUp"
                  style={{ animationDelay: `${idx * 0.05}s` }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <h2 className="text-2xl font-bold text-gradient flex-1 group-hover:text-white transition-colors line-clamp-2">
                      {note.title}
                    </h2>
                    <button
                      onClick={() => deleteNote(note._id)}
                      className="btn-danger opacity-0 group-hover:opacity-100 transition-opacity ml-3 text-xl px-3 py-1 flex-shrink-0"
                      title="Delete note"
                    >
                      ✕
                    </button>
                  </div>

                  <p className="text-slate-300 mb-4 line-clamp-4 font-light leading-relaxed">
                    {note.content}
                  </p>

                  {note.tags?.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {note.tags.map((tag, index) => (
                        <span key={index} className="tag">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {note.createdAt && (
                    <div className="border-t border-slate-700 pt-3 text-xs text-slate-500">
                      📅 {new Date(note.createdAt).toLocaleDateString('en-US', {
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
