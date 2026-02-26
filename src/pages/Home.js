import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import ShareButton from "../components/ShareButton";

const CATEGORIES = [
  "All",
  "Tech",
  "AI",
  "Backend",
  "Frontend",
  "DevOps",
  "Other",
];

function Home() {
  const [articles, setArticles] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);

  // Debounced fetch — re-runs whenever search or category changes.
  // Passes them as query params so the backend searches title, content AND tags.
  useEffect(() => {
    let cancelled = false;

    const timer = setTimeout(() => {
      setLoading(true);
      const params = {};
      if (search) params.search = search;
      if (category && category !== "All") params.category = category;

      console.log("[Home] fetching, params:", params);
      API.get("/articles", { params })
        .then((res) => {
          if (!cancelled) {
            console.log("[Home] got", res.data.length, "articles");
            setArticles(res.data);
          }
        })
        .catch((err) => console.error("[Home] API error:", err))
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
    }, 400);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [search, category]);

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 py-10">
        <h1 className="text-4xl font-serif font-bold mb-8">
          Discover stories, ideas, and insights
        </h1>

        {/* Search + Filter */}
        <div className="flex gap-3 mb-4">
          <input
            className="flex-1 border rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black bg-white text-sm"
            placeholder="Search by title, content or tag…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="border rounded-full px-4 py-2 focus:outline-none bg-white text-sm"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c === "All" ? "" : c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* Result count */}
        {(search || category) && !loading && (
          <p className="text-xs text-gray-400 mb-6">
            {articles.length} result{articles.length !== 1 ? "s" : ""} found
            {search && <span> for &ldquo;{search}&rdquo;</span>}
          </p>
        )}

        {/* Loading */}
        {loading && (
          <div className="text-center py-16 text-gray-400">
            Loading articles…
          </div>
        )}

        {/* Empty state */}
        {!loading && articles.length === 0 && (
          <p className="text-gray-400 text-center py-16">No articles found.</p>
        )}

        {/* Article Cards */}
        {!loading && (
          <div className="grid grid-cols-1 gap-6">
            {articles.map((a) => (
              <div
                key={a.id}
                className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 p-6 flex flex-col"
              >
                {/* Category Badge */}
                <span className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
                  {a.category}
                </span>

                {/* Title */}
                <Link to={`/article/${a.id}`}>
                  <h2 className="text-lg font-semibold text-gray-900 mb-2 leading-snug line-clamp-2 hover:underline">
                    {a.title}
                  </h2>
                </Link>

                {/* Summary */}
                <p className="text-sm text-gray-500 leading-relaxed line-clamp-3 flex-1">
                  {a.summary}
                </p>

                {/* Tags — clicking a tag fills the search box and triggers a new search */}
                {a.tags && a.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-3">
                    {a.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full cursor-pointer hover:bg-blue-100 hover:text-blue-600 transition-colors"
                        onClick={() => setSearch(tag)}
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Footer */}
                <div className="mt-4 pt-4 border-t border-gray-100 text-xs text-gray-400 flex justify-between items-center">
                  <span>
                    By{" "}
                    <span className="font-medium text-gray-600">
                      {a.username}
                    </span>
                    {a.created_at && (
                      <span className="ml-2">
                        ·{" "}
                        {new Date(a.created_at).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    )}
                  </span>
                  <ShareButton articleId={a.id} title={a.title} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
