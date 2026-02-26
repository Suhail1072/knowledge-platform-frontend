import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import ShareButton from "../components/ShareButton";

function ConfirmModal({ message, onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-80 max-w-full">
        <p className="text-gray-800 text-sm mb-6">{message}</p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-sm text-gray-600 border border-gray-300 rounded-full hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 text-sm text-white bg-red-500 rounded-full hover:bg-red-600 transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

function MyArticles() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [confirmId, setConfirmId] = useState(null); // id of article pending delete
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    API.get("/articles/my")
      .then((res) => setArticles(res.data))
      .catch((err) => {
        console.error("MyArticles error:", err.response || err.message);
        setError(err.response?.data?.message || "Failed to load articles.");
      })
      .finally(() => setLoading(false));
  }, [navigate]);

  const handleDeleteConfirmed = async () => {
    await API.delete(`/articles/${confirmId}`);
    setArticles(articles.filter((a) => a.id !== confirmId));
    setConfirmId(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center text-gray-400">
        Loading…
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Confirm Delete Popup */}
      {confirmId && (
        <ConfirmModal
          message="Are you sure you want to delete this article? This cannot be undone."
          onConfirm={handleDeleteConfirmed}
          onCancel={() => setConfirmId(null)}
        />
      )}

      <div className="max-w-3xl mx-auto px-4 py-10">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-serif font-bold">My Articles</h1>
          <Link
            to="/create"
            className="bg-black text-white text-sm px-5 py-2 rounded-full hover:opacity-80 transition-opacity"
          >
            + Write new
          </Link>
        </div>

        {/* Error */}
        {error && (
          <div className="text-sm text-red-500 bg-red-50 border border-red-200 rounded px-4 py-3 mb-6">
            {error}
          </div>
        )}

        {/* Empty state */}
        {!error && articles.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            <p className="text-lg mb-4">You haven't written anything yet.</p>
            <Link to="/create" className="underline text-black text-sm">
              Write your first article →
            </Link>
          </div>
        )}

        {/* Article Cards */}
        <div className="grid grid-cols-1 gap-6">
          {articles.map((a) => (
            <div
              key={a.id}
              className="bg-white border border-gray-200 rounded-lg shadow-sm p-6"
            >
              <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                {a.category}
              </span>

              <Link to={`/article/${a.id}`}>
                <h2 className="text-lg font-semibold text-gray-900 mt-1 mb-2 hover:underline line-clamp-2">
                  {a.title}
                </h2>
              </Link>

              <p className="text-sm text-gray-500 leading-relaxed line-clamp-2 mb-4">
                {a.summary}
              </p>

              <div className="flex justify-between items-center">
                <ShareButton articleId={a.id} title={a.title} />
                <div className="flex gap-3">
                  <button
                    onClick={() => navigate(`/edit/${a.id}`)}
                    className="text-xs text-gray-500 hover:text-black transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => setConfirmId(a.id)}
                    className="text-xs text-red-400 hover:text-red-600 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MyArticles;
