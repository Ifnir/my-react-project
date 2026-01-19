import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { signIn, signUp } from "../api/auth.api"
import { useAuth } from "../auth/AuthProvider"

export function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { user } = useAuth()

  async function handleLogin() {
    await signIn(email, password)
  }

  useEffect(() => {
    if (user) {
      navigate("/", { replace: true })
    }
  }, [user, navigate])

  async function handleSignup() {
    setLoading(true)
    try {
      // Vi kalder tilmeldingen (husk at din signUp skal håndtere profil-oprettelse)
      await signUp(email, password)
      alert("Tjek din email for bekræftelse!")
      navigate("/login")
    } catch (error) {
      alert("Fejl ved oprettelse: " + (error as any).message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-white relative overflow-hidden">
      {/* Background “tech bits” effect */}
      <div className="absolute inset-0 bg-gradient-to-tr from-green-900 via-white to-green-800 opacity-30"></div>
      <div className="absolute inset-0 grid grid-cols-20 grid-rows-20 gap-1 opacity-20">
        {[...Array(400)].map((_, i) => (
          <div
            key={i}
            className="w-full h-full bg-green-600/30 rounded-sm animate-pulse"
          ></div>
        ))}
      </div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md bg-white/90 backdrop-blur-md border-2 border-orange-500 rounded-xl p-8 shadow-xl">
        <h1 className="text-3xl font-bold text-orange-400 mb-6 text-center">
          Login
        </h1>

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 p-3 rounded border border-green-500 bg-white text-green-200 placeholder-green-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-4 p-3 rounded border border-green-500 bg-white text-green-200 placeholder-green-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
        />

        {/* Login button */}
        <button className="w-full mb-4 py-3 rounded bg-orange-500 text-white font-bold hover:bg-orange-600 transition" onClick={handleLogin}>
          Login
        </button>

        {/* Magic link / OAuth buttons */}
        <div className="flex flex-col gap-3">
          <button className="w-full py-2 rounded bg-blue-600 text-white hover:bg-blue-500 transition">
            Continue with Google
          </button>
          <button className="w-full py-2 rounded bg-gray-800 text-white hover:bg-gray-700 transition">
            Continue with Apple
          </button>
          <button className="w-full py-2 rounded bg-blue-800 text-white hover:bg-blue-700 transition">
            Continue with Facebook
          </button>
          {/* Signup button */}
        <button 
          className="w-full mb-4 py-3 rounded bg-orange-500 text-white font-bold hover:bg-orange-600 transition disabled:opacity-50" 
          onClick={handleSignup}
          disabled={loading}
        >
          {loading ? "Opretter..." : "Opret konto"}
        </button>


          

          <Link to="/">
            <button className="w-full py-2 rounded bg-green-700 text-white hover:bg-green-600 transition">
              Back
            </button>
          </Link>
        </div>
      </div>
    </div>
    </>
  )
}

