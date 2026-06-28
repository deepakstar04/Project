import { useState } from "react"
import { Link, NavLink } from "react-router-dom"
import Button from "@/components/common/Button"


export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-white/90 backdrop-blur border-b">
      <div className="max-w-content mx-auto h-16 px-4 md:px-6 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img
            src="/media.svg"
            alt="media logo"
            className="w-40 md:w-48 lg:w-60"
          />
        </Link>

        {/* Desktop / Tablet Menu */}
        <div className="hidden md:flex items-center gap-6">
          <NavItem to="/feed">Feed</NavItem>

          <Link
            to="/write"
            className="bg-primary text-amber-600 px-5 py-2 rounded-full text-lg font-medium hover:opacity-90 transition"
          >
            Write
          </Link>

          <Link
            to="/login"
            className="bg-blue-900 text-white px-4 py-2 rounded-full text-lg hover:bg-blue-800 transition"
          >
            Sign in
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          className="md:hidden text-white text-4xl font-bold bg-black hover:bg-amber-50 hover:text-black  transition"
          onClick={() => setOpen(!open)}
        >
          ☰
        </Button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t animate-slideDown">
          <div className="flex flex-col p-4 gap-4">
            <MobileNavItem to="/feed" onClick={() => setOpen(false)}>
              Feed
            </MobileNavItem>

            <MobileNavItem to="/write" onClick={() => setOpen(false)}>
              Write
            </MobileNavItem>

            <MobileNavItem to="/login" onClick={() => setOpen(false)}>
              Sign in
            </MobileNavItem>
          </div>
        </div>
      )}
    </nav>
  )
}

/* Desktop Nav Item */
function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `text-lg transition relative ${
          isActive
            ? "text-textPrimary font-semibold"
            : "text-textSecondary hover:text-textPrimary"
        }`
      }
    >
      {children}
    </NavLink>
  )
}

/* Mobile Nav Item */
function MobileNavItem({ to, children, onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="text-lg py-2 px-2 rounded hover:bg-gray-100 transition"
    >
      {children}
    </Link>
  )
}
