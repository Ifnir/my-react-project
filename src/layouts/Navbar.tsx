import { useState, useRef, useEffect } from "react"
import { Link } from "react-router-dom"
import { useAuth } from "../auth/AuthProvider"
import { supabase } from "../api/supabase.client"

export function Navbar() {
  const { user } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Close dropdown if clicked outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  async function handleLogout() {
    await supabase.auth.signOut()
    setDropdownOpen(false)
  }

  return (
    <nav className="bg-white border-b-2 border-orange-500 p-4 relative z-20 sticky top-0">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left links */}
        <div className="flex items-center gap-4">
          <Link to="/" className="text-green-400 font-bold hover:text-orange-400 transition">
            Home
          </Link>
          <Link to="/about" className="text-green-400 font-bold hover:text-orange-400 transition">
            About
          </Link>
          <Link to="/bookings" className="text-green-400 font-bold hover:text-orange-400 transition">
            Bookings
          </Link>
        </div>

        {/* Desktop User Menu */}
        <div className="hidden md:flex items-center gap-4 relative">
          {user ? (
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="text-green-300 font-medium hover:text-orange-400 transition"
              >
                {user.email} ▾
              </button>
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white border border-orange-500 rounded shadow-lg flex flex-col">
                  <Link
                    to="/profile"
                    className="px-4 py-2 text-green-300 hover:bg-orange-500 hover:text-black transition"
                  >
                    Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="px-4 py-2 text-green-300 hover:bg-orange-500 hover:text-black transition text-left"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="bg-blue-700 hover:bg-blue-600 text-white px-3 py-1 rounded font-bold transition"
            >
              Login
            </Link>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-green-400 focus:outline-none"
          >
            {/* Hamburger icon */}
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d={
                  mobileOpen
                    ? "M6 18L18 6M6 6l12 12"
                    : "M4 6h16M4 12h16M4 18h16"
                }
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden mt-2 flex flex-col gap-2 px-2">
          <Link
            to="/"
            className="text-green-400 font-bold hover:text-orange-400 transition"
          >
            Home
          </Link>
          <Link
            to="/about"
            className="text-green-400 font-bold hover:text-orange-400 transition"
          >
            About
          </Link>
          {user ? (
            <>
              <Link
                to="/profile"
                className="px-3 py-1 text-green-300 hover:bg-orange-500 hover:text-black rounded transition"
              >
                Profile
              </Link>
              <button
                onClick={handleLogout}
                className="px-3 py-1 text-green-300 hover:bg-orange-500 hover:text-black rounded transition text-left"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="bg-blue-700 hover:bg-blue-600 text-white px-3 py-1 rounded font-bold transition"
            >
              Login
            </Link>
          )}
        </div>
      )}
    </nav>
  )
}
