import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";

const CATEGORIES = ["Tech", "AI", "Backend", "Frontend", "DevOps", "Other"];

function EditArticle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    content: "",
    category: "Tech",
    tags: [],
  });
  const [tagInput, setTagInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [improving, setImproving] = useState(false);
  const [suggestingTags, setSuggestingTags] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    API.get(`/articles/${id}`)
      .then((res) => {
        const { title, content, category, tags } = res.data;
        setForm({
          title: title || "",
          content: content || "",
          category: category || "Tech",
          tags: tags || [],
        });
      })
      .catch(() => setError("Failed to load article."))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSave = async () => {
    if (!form.title || !form.content) {
      setError("Title and content are required.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      await API.put(`/articles/${id}`, form);
      navigate("/my-articles");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save changes.");
    } finally {
      setSaving(false);
    }
  };

  const improveAI = async () => {
    if (!form.content.trim()) {
      setError("Write some content first before improving with AI.");
      return;
    }
    setImproving(true);
    setError("");
    try {
      const res = await API.post("/articles/ai-improve", { content: form.content });
      setForm({ ...form, content: res.data.improved });
    } catch {
      setError("AI improvement failed.");
    } finally {
      setImproving(false);
    }
  };

  const suggestTags = async () => {
    if (!form.content.trim()) {
      setError("Write some content first to get tag suggestions.");
      return;
    }
    setSuggestingTags(true);
    setError("");
    try {
      const res = await API.post("/articles/suggest-tags", {
        content: form.content,
        title: form.title,
      });
      const merged = [...new Set([...form.tags, ...res.data.tags])];
      setForm({ ...form, tags: merged });
    } catch {
      setError("Tag suggestion failed.");
    } finally {
      setSuggestingTags(false);
    }
  };

  const addTag = (e) => {
    if ((e.key === "Enter" || e.key === ",") && tagInput.trim()) {
      e.preventDefault();
      const newTag = tagInput.trim().toLowerCase().replace(/,/g, "");
      if (!form.tags.includes(newTag)) {
        setForm({ ...form, tags: [...form.tags, newTag] });
      }
      setTagInput("");
    }
  };

  const removeTag = (tag) => {
    setForm({ ...form, tags: form.tags.filter((t) => t !== tag) });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center text-gray-400">
        Loading article…
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-serif font-bold">Edit Article</h1>
          <button
            onClick={() => navigate("/my-articles")}
            className="text-sm text-gray-500 hover:text-black transition-colors"
          >
            ← Back
          </button>
        </div>

        {error && (
          <div className="text-sm text-red-500 bg-red-50 border border-red-200 rounded px-4 py-3 mb-6">
            {error}
          </div>
        )}

        {/* Title */}
        <div className="mb-6">
          <label className="block text-xs text-gray-500 uppercase tracking-wide mb-1">Title</label>
          <input
            className="w-full text-2xl font-serif border-b border-gray-300 py-2 focus:outline-none focus:border-black transition-colors bg-transparent"
            placeholder="Article title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
        </div>

        {/* Category */}
        <div className="mb-6">
          <label className="block text-xs text-gray-500 uppercase tracking-wide mb-1">Category</label>
          <select
            className="border border-gray-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-black bg-white"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Content */}
        <div className="mb-6">
          <label className="block text-xs text-gray-500 uppercase tracking-wide mb-1">Content</label>
          <textarea
            rows="14"
            className="w-full text-base leading-relaxed border border-gray-200 rounded-lg p-4 focus:outline-none focus:border-black transition-colors resize-none bg-white"
            placeholder="Write your article content..."
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
          />
        </div>

        {/* AI Improve */}
        <div className="mb-6">
          <button
            type="button"
            onClick={improveAI}
            disabled={improving}
            className="px-4 py-2 border border-gray-300 rounded-full text-sm hover:bg-gray-100 transition disabled:opacity-50"
          >
            {improving ? "Improving…" : "✨ Improve with AI"}
          </button>
        </div>

        {/* Tags */}
        <div className="mb-8 border border-gray-200 rounded-lg p-4 bg-white">
          <div className="flex justify-between items-center mb-2">
            <label className="text-xs text-gray-500 uppercase tracking-wide">
              Tags <span className="normal-case text-gray-400">(press Enter or comma to add)</span>
            </label>
            <button
              type="button"
              onClick={suggestTags}
              disabled={suggestingTags}
              className="text-xs text-blue-500 hover:text-blue-700 disabled:opacity-50 transition-colors"
            >
              {suggestingTags ? "Suggesting…" : "🤖 Suggest tags"}
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mb-2">
            {form.tags.map((tag) => (
              <span
                key={tag}
                className="flex items-center gap-1 text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full border border-gray-200"
              >
                #{tag}
                <button
                  type="button"
                  onClick={() => removeTag(tag)}
                  className="text-gray-400 hover:text-red-500 ml-1 leading-none"
                >
                  ×
                </button>
              </span>
            ))}
          </div>

          <input
            className="w-full border-b border-gray-200 py-2 text-sm focus:outline-none focus:border-black bg-transparent"
            placeholder="e.g. javascript, react, api"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={addTag}
          />
        </div>

        {/* Save / Cancel */}
        <div className="flex gap-3">
          <button
            onClick={handleSave}
            disabled={saving}
            className="bg-black text-white px-6 py-2 rounded-full text-sm hover:opacity-80 transition-opacity disabled:opacity-50"
          >
            {saving ? "Saving…" : "Save changes"}
          </button>
          <button
            onClick={() => navigate("/my-articles")}
            className="border border-gray-300 text-gray-600 px-6 py-2 rounded-full text-sm hover:bg-gray-50 transition"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditArticle;