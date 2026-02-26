import React, { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.email || !form.password) {
      setError("Email and password are required.");
      return;
    }
    setLoading(true);
    try {
      const res = await API.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message || "Login failed. Please try again.",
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
          Welcome back
        </h2>
        <p className="text-sm text-gray-400 text-center mb-7">
          Sign in to your account
        </p>

        {error && (
          <div className="text-sm text-red-500 bg-red-50 border border-red-200 rounded px-3 py-2 mb-5">
            {error}
          </div>
        )}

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
              placeholder="Your password"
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
          disabled={loading}
          className="w-full bg-black text-white py-2 rounded-full hover:opacity-80 transition-opacity text-sm disabled:opacity-50"
        >
          {loading ? "Signing in…" : "Login"}
        </button>

        <p className="text-center text-sm text-gray-400 mt-6">
          Don't have an account?{" "}
          <Link to="/signup" className="text-black underline">
            Sign up
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
