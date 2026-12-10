import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import image from "../NavBar/download 1.png";

const links = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Group Trips", path: "/group-trips" },
  { name: "Custom Trips", path: "/custom-trips" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);
 
  return (
    <>
      {/* Topbar */}
      <div className="bg-sky-400 text-white py-3">
        <div className="max-w-full mx-auto px-2 lg:px-28 flex items-center justify-between font-bold text-base">
          <div className="flex items-center gap-3">
            {/* Facebook */}
            <svg width="20" height="20" viewBox="0 0 40 40">
              <rect width="40" height="40" rx="20" fill="#FFFFFF" />
              <path
                fill="#1877F2"
                d="M22.5 33V21.5h3.9l.6-4.5h-4.5v-2.9c0-1.3.4-2.2 2.3-2.2h2.4v-4a32 32 0 0 0-3.5-.2c-3.5 0-5.9 2.1-5.9 6v3.3h-4v4.5h4V33z"
              />
            </svg>

            {/* Instagram */}
            <svg width="30" height="30" viewBox="0 0 40 40">
              <rect
                x="9"
                y="9"
                width="22"
                height="22"
                rx="6"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.5"
              />
              <circle
                cx="20"
                cy="20"
                r="5"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.5"
              />
              <circle cx="27" cy="13" r="1.5" fill="#FFFFFF" />
            </svg>

            {/* LinkedIn */}
            <svg width="30" height="30" viewBox="0 0 40 40">
              <rect x="7" y="7" width="26" height="26" rx="3" fill="#FFFFFF" />
              <path
                fill="#0A66C2"
                transform="translate(4 5) scale(0.75)"
                d="M12 15h4v13h-4V15zm2-6a2.3 2.3 0 1 0 0 4.6A2.3 2.3 0 0 0 14 9zm5 6h4v1.8c.7-1.2 1.9-2.1 3.8-2.1 4 0 4.8 2.6 4.8 6V28h-4v-6.5c0-1.6 0-3.6-2.2-3.6s-2.5 1.7-2.5 3.5V28h-4V15z"
              />
            </svg>

            <div className="hidden md:flex items-center gap-3 border-l border-white pl-3">
              <span>+91 1234567890</span>
              <span>wilderway@yopmail.com</span>
            </div>
          </div>
          <div className="flex gap-1">
         
                <Link to="/login" onClick={closeMenu}>
                  Login
                </Link>
                <span>/</span>
                <Link to="/signup" onClick={closeMenu}>
                  Signup
                </Link>
            
              <Link className="ml-3" to="/profile" onClick={closeMenu}>
             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 128 128">
  <circle cx="64" cy="64" r="64" fill="#545454"/>
  <circle cx="64" cy="52" r="23.5" fill="#c0c0c0"/>
  <path fill="#c0c0c0" d="M19 109.5C28 90 45 79 64 79s36 11 45 30.5a64 64 0 0 1-90 0z"/>
</svg>
              </Link>
              
            
          </div>
        </div>
      </div>

      {/* Main Navbar (sticky) */}
      <header className="sticky top-0 z-50 w-full bg-white">
        <nav className="w-full px-4 lg:px-26 h-20 flex items-center justify-between">
          <Link to="/" onClick={closeMenu}>
            <img src={image} alt="Wilderway Logo" className="h-12 w-auto" />
          </Link>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-9 font-semibold text-lg">
            {links.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    isActive
                      ? "text-sky-500"
                      : "text-blue-900 hover:text-sky-400"
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Contact Button */}
          <Link
            to="/contact"
            className="hidden lg:block bg-sky-500 hover:bg-sky-600 text-white font-semibold px-6 py-2.5 rounded-md shadow-lg shadow-sky-500/30"
          >
            Contact Us
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="lg:hidden border border-slate-300 text-blue-900 px-3 py-2 text-sm font-semibold rounded cursor-pointer"
          >
            {open ? "✕ Close" : "☰ Menu"}
          </button>
        </nav>

        {/* Mobile Links */}
        {open && (
          <ul className="lg:hidden bg-slate-700 text-white px-6 py-4 flex flex-col gap-4 font-semibold">
            {[...links, { name: "Contact Us", path: "/contact" }].map(
              (link) => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      isActive ? "block text-sky-400" : "block"
                    }
                  >
                    {link.name}
                  </NavLink>
                </li>
              )
            )}
          </ul>
        )}
      </header>
    </>
  );
}

export default Navbar;
