import { BrowserRouter, Routes, Route } from "react-router-dom"
//import { ProtectedRoute } from "./routes/ProtectedRoute"
import { LoginPage } from "./pages/LoginPage"
import { PostsPage } from "./pages/PostsPage"
import { AboutPage } from "./pages/AboutPage"
import { BookingsPage } from "./pages/BookingsPage"
import { MainLayout } from "./layouts/MainLayout"
import { PublicRoute } from "./routes/PublicRoute"
import AdminDashboard from "@/pages/admin/AdminDashboard"
import { AdminRoute } from "./routes/AdminRoute"
import NotFound from "@/pages/NotFound"


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<NotFound />} />
        <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
        <Route element={<MainLayout />}>
          <Route path="/" element={<PostsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/bookings" element={<BookingsPage />} />
        </Route>
        <Route
        path="/admin"
        element={
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        }
      />
      </Routes>
    </BrowserRouter>
  )
}

export default App
