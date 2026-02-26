import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import ShareButton from "../components/ShareButton";

function ArticleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);

  useEffect(() => {
    API.get(`/articles/${id}`).then((res) => setArticle(res.data));
  }, [id]);

  if (!article)
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-400">
        Loading...
      </div>
    );

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-4 py-12">

        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="text-sm text-gray-400 hover:text-black mb-8 flex items-center gap-1 transition-colors"
        >
          ← Back
        </button>

        {/* Category Badge */}
        <span className="text-xs font-medium uppercase tracking-widest text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
          {article.category}
        </span>

        {/* Title */}
        <h1 className="text-4xl font-serif font-bold mt-4 mb-4 leading-tight">
          {article.title}
        </h1>

        {/* Author + Dates + Share */}
        <div className="flex flex-wrap justify-between items-center gap-4 border-y border-gray-100 py-4 mb-8">
          <div className="flex flex-col gap-1">
            <span className="text-sm font-medium text-gray-800">
              ✍️ {article.username}
            </span>
            <span className="text-xs text-gray-400">
              Published: {formatDate(article.created_at)}
              {article.updated_at && article.updated_at !== article.created_at && (
                <span className="ml-3">
                  · Updated: {formatDate(article.updated_at)}
                </span>
              )}
            </span>
          </div>
          <ShareButton articleId={article.id} title={article.title} />
        </div>

        {/* Content */}
        <div className="text-lg leading-relaxed text-gray-800 whitespace-pre-wrap break-words mb-10">
          {article.content}
        </div>

        {/* Tags */}
        {article.tags && article.tags.length > 0 && (
          <div className="border-t border-gray-100 pt-6">
            <p className="text-xs text-gray-400 uppercase tracking-wide mb-3">Tags</p>
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full border border-gray-200"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ArticleDetail;