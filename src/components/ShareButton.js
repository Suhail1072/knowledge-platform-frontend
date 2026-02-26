import React, { useState, useRef, useEffect } from "react";

function ShareButton({ articleId, title }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const ref = useRef(null);

  const url = `${window.location.origin}/article/${articleId}`;

  // Close menu when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const copyLink = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
      setOpen(false);
    }, 1500);
  };

  const shareTwitter = () => {
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
      "_blank",
    );
    setOpen(false);
  };

  const shareWhatsApp = () => {
    window.open(
      `https://wa.me/?text=${encodeURIComponent(title + " " + url)}`,
      "_blank",
    );
    setOpen(false);
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={(e) => {
          e.preventDefault();
          setOpen(!open);
        }}
        className="text-xs text-gray-400 hover:text-gray-700 transition-colors flex items-center gap-1"
        title="Share"
      >
        {/* Share icon (SVG) */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-3.5 h-3.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 8a3 3 0 11-6 0 3 3 0 016 0zM6 20a3 3 0 110-6 3 3 0 010 6zM18 20a3 3 0 110-6 3 3 0 010 6zM8.59 13.51l6.83 3.98M15.41 6.51L8.59 10.49"
          />
        </svg>
        Share
      </button>

      {open && (
        <div className="absolute right-0 bottom-7 w-44 bg-white border border-gray-200 rounded-lg shadow-md z-20 py-1 text-sm">
          <button
            onClick={copyLink}
            className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700 flex items-center gap-2"
          >
            <span>{copied ? "✓" : "🔗"}</span>
            {copied ? "Copied!" : "Copy link"}
          </button>
          <button
            onClick={shareTwitter}
            className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700 flex items-center gap-2"
          >
            <span>𝕏</span> Share on X
          </button>
          <button
            onClick={shareWhatsApp}
            className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700 flex items-center gap-2"
          >
            <span>💬</span> WhatsApp
          </button>
        </div>
      )}
    </div>
  );
}

export default ShareButton;
