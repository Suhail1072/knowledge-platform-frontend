import React, { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";

function Signup() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.username || !form.email || !form.password) {
      setError("All fields are required.");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setLoading(true);
    try {
      await API.post("/auth/signup", form);
      setSuccess(true);
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setError(
        err.response?.data?.message || "Signup failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-10 rounded shadow-md w-96"
      >
        <h2 className="text-2xl font-serif font-bold mb-1 text-center">
          Create an account
        </h2>
        <p className="text-sm text-gray-400 text-center mb-7">
          Join KnowledgeAI and start writing
        </p>

        {error && (
          <div className="text-sm text-red-500 bg-red-50 border border-red-200 rounded px-3 py-2 mb-5">
            {error}
          </div>
        )}

        {success && (
          <div className="text-sm text-green-600 bg-green-50 border border-green-200 rounded px-3 py-2 mb-5">
            Account created! Redirecting to login…
          </div>
        )}

        <div className="mb-5">
          <label className="block text-xs text-gray-500 mb-1 uppercase tracking-wide">
            Username
          </label>
          <input
            className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black transition-colors text-sm"
            placeholder="Your display name"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
          />
        </div>

        <div className="mb-5">
          <label className="block text-xs text-gray-500 mb-1 uppercase tracking-wide">
            Email
          </label>
          <input
            type="email"
            className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black transition-colors text-sm"
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>

        <div className="mb-7">
          <label className="block text-xs text-gray-500 mb-1 uppercase tracking-wide">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              className="w-full border-b border-gray-300 py-2 pr-10 focus:outline-none focus:border-black transition-colors text-sm"
              placeholder="Min. 6 characters"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading || success}
          className="w-full bg-black text-white py-2 rounded-full hover:opacity-80 transition-opacity text-sm disabled:opacity-50"
        >
          {loading ? "Creating account…" : "Sign Up"}
        </button>

        <p className="text-center text-sm text-gray-400 mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-black underline">
            Log in
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Signup;
