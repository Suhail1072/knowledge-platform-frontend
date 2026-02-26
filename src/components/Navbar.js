import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="border-b bg-gray-100 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto flex justify-between items-center py-4 px-4">
        <Link to="/" className="text-2xl font-serif font-bold">
          KnowledgeAI
        </Link>

        <div className="space-x-6 text-gray-700">
          <Link to="/" className="hover:text-black">
            Home
          </Link>

          {token && (
            <>
              <Link to="/create" className="hover:text-black">
                Write
              </Link>
              <Link to="/my-articles" className="hover:text-black">
                My Articles
              </Link>
            </>
          )}

          {!token ? (
            <>
              <Link to="/login" className="hover:text-black">
                Login
              </Link>
              <Link
                to="/signup"
                className="bg-black text-white px-4 py-1 rounded-full hover:opacity-80"
              >
                Get Started
              </Link>
            </>
          ) : (
            <button
              onClick={logout}
              className="text-red-500 hover:text-red-700"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
