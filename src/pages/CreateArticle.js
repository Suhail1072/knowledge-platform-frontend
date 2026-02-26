import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

const CATEGORIES = ["Tech", "AI", "Backend", "Frontend", "DevOps", "Other"];

function CreateArticle() {
  const [form, setForm] = useState({
    title: "",
    content: "",
    category: "Tech",
    tags: [],
  });
  const [tagInput, setTagInput] = useState("");
  const [error, setError] = useState("");
  const [publishing, setPublishing] = useState(false);
  const [improving, setImproving] = useState(false);
  const [suggestingTags, setSuggestingTags] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!form.title.trim()) {
      setError("Title is required before you can publish.");
      return;
    }
    if (!form.content.trim()) {
      setError("Content cannot be empty.");
      return;
    }
    setError("");
    setPublishing(true);
    try {
      await API.post("/articles", form);
      navigate("/my-articles");
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to publish. Make sure you are logged in."
      );
    } finally {
      setPublishing(false);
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
      // Merge suggested tags, avoid duplicates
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

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-serif font-bold mb-8">Write your story</h1>

        {/* Error banner */}
        {error && (
          <div className="text-sm text-red-500 bg-red-50 border border-red-200 rounded px-4 py-3 mb-6">
            {error}
          </div>
        )}

        {/* Title */}
        <div className="mb-2">
          <input
            className={`w-full text-3xl font-serif border-b py-2 outline-none bg-transparent transition-colors ${
              !form.title.trim() && error
                ? "border-red-400 placeholder-red-300"
                : "border-gray-300 focus:border-black"
            }`}
            placeholder="Title *"
            value={form.title}
            onChange={(e) => {
              setForm({ ...form, title: e.target.value });
              if (error) setError("");
            }}
          />
          {!form.title.trim() && (
            <p className="text-xs text-red-500 mt-1">* Title is required</p>
          )}
        </div>

        {/* Category */}
        <div className="mb-6 mt-5">
          <select
            className="border border-gray-300 rounded-full px-4 py-2 text-sm focus:outline-none bg-white"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Content */}
        <textarea
          rows="12"
          className="w-full text-lg leading-relaxed border-none outline-none resize-none bg-transparent"
          placeholder="Tell your story..."
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
        />

        {/* Tags */}
        <div className="mt-6 border-t border-gray-200 pt-6">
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

          {/* Tag chips */}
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
            className="w-full border-b border-gray-300 py-2 text-sm focus:outline-none focus:border-black bg-transparent"
            placeholder="e.g. javascript, react, api"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={addTag}
          />
        </div>

        {/* Actions */}
        <div className="mt-6 flex gap-4 items-center border-t border-gray-200 pt-6">
          <button
            type="button"
            onClick={improveAI}
            disabled={improving}
            className="px-4 py-2 border border-gray-300 rounded-full text-sm hover:bg-gray-100 transition disabled:opacity-50"
          >
            {improving ? "Improving…" : "✨ Improve with AI"}
          </button>

          <button
            onClick={handleSubmit}
            disabled={publishing}
            className="bg-black text-white px-6 py-2 rounded-full text-sm hover:opacity-80 transition disabled:opacity-50 flex items-center gap-2"
          >
            {publishing ? "Publishing…" : "Publish"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default CreateArticle;