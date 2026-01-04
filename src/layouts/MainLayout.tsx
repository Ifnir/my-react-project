import { Outlet } from "react-router-dom"
import { Navbar } from "./Navbar"
import { Footer } from "./Footer"

export function MainLayout() {
  return (
    <>
     
      <div className="flex flex-col min-h-screen bg-white text-green-300">
      {/* Top Navbar */}
      <Navbar />

      {/* Main area */}
      <div className="flex flex-1 w-full md:pl-6">
         {/* Left Sidebar */}
        <aside className="hidden md:flex flex-col w-64 gap-2 pr-8 border-r-2 border-orange-500 sticky top-0 self-start h-screen bg-white/10 backdrop-blur-md p-2">
          <nav className="flex flex-col gap-4">
            <a href="/admin" className="px-3 py-2 rounded hover:bg-orange-500 hover:text-black transition">
              Dashboard
            </a>
            <a href="/posts" className="px-3 py-2 rounded hover:bg-orange-500 hover:text-black transition">
              Posts
            </a>
            <a href="/profile" className="px-3 py-2 rounded hover:bg-orange-500 hover:text-black transition">
              Profile
            </a>
            <a href="/about" className="px-3 py-2 rounded hover:bg-orange-500 hover:text-black transition">
              About
            </a>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 pt-16 px-4 md:px-6">
          <Outlet />
        </main>
      </div>

      {/* Footer */}
      <Footer />
    </div>
    </>
  )
}
