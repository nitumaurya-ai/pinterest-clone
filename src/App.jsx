import { Routes, Route, Link } from "react-router-dom"

import Home from "./pages/Home"
import Saved from "./pages/Saved"
import Profile from "./pages/Profile"
import { useContext } from "react"
import { AppContext } from "./context/AppContext"

import { FaMoon, FaSun } from "react-icons/fa"

function App() {
  const { theme, setTheme } =
  useContext(AppContext)
  return (
   <div
  className={`min-h-screen duration-300 ${
    theme === "dark"
      ? "bg-[#111827] text-white"
      : "bg-gray-100 text-black"
  }`}
>

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-gray-800">

        <h1 className="text-3xl font-bold text-red-500">
          Pinterest
        </h1>

        {/* Navigation */}
        <div className="flex gap-6 text-lg">
          <button
  onClick={() =>
    setTheme(
      theme === "dark"
        ? "light"
        : "dark"
    )
  }
  className="bg-[#1f2937] p-3 rounded-full"
>

  {theme === "dark" ? (
    <FaSun />
  ) : (
    <FaMoon />
  )}

</button>

          <Link
            to="/"
            className="hover:text-red-500 duration-300"
          >
            Home
          </Link>

          <Link
            to="/saved"
            className="hover:text-red-500 duration-300"
          >
            Saved
          </Link>

          <Link
            to="/profile"
            className="hover:text-red-500 duration-300"
          >
            Profile
          </Link>

        </div>

      </nav>

      {/* Pages */}
      <div className="p-8">

        <Routes>

          <Route path="/" element={<Home />} />

          <Route
            path="/saved"
            element={<Saved />}
          />

          <Route
            path="/profile"
            element={<Profile />}
          />

        </Routes>

      </div>

    </div>
  )
}

export default App