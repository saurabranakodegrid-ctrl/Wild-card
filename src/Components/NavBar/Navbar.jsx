import { useState } from "react";
import image from "../NavBar/download 1.png";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Topbar */}
      <div className="bg-sky-400 text-white px-3 md:px-5 py-3 flex flex-wrap items-center justify-between text-xs">
        {/* Social + Contact */}
        <div className="flex flex-wrap font-Arial font-bold text-lg  items-center gap-3">
          {/* Social Icons */}
          <div className="flex gap-3  items-center">
            <span>
              {/* <img src={image4} alt="facebook logo" className="w-5 h-5 bg-transparent" /> */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 40 40"
              >
                <rect width="40" height="40" rx="20" fill="#FFFFFF" />
                <path
                  fill="#1877F2"
                  d="M22.5 33V21.5h3.9l.6-4.5h-4.5v-2.9c0-1.3.4-2.2 2.3-2.2h2.4v-4a32 32 0 0 0-3.5-.2c-3.5 0-5.9 2.1-5.9 6v3.3h-4v4.5h4V33z"
                />
              </svg>
            </span>
            <span>
              {/* <img src={image3} alt=" instagram logo"  className="w-5 h-5 bg-transparent" /> */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="30"
                height="30"
                viewBox="0 0 40 40"
              >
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
            </span>
            <span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="30"
                height="30"
                viewBox="0 0 40 40"
              >
                <rect
                  x="7"
                  y="7"
                  width="26"
                  height="26"
                  rx="3"
                  fill="#FFFFFF"
                />
                <path
                  fill="#0A66C2"
                  transform="translate(4 5) scale(0.75)"
                  d="M12 15h4v13h-4V15zm2-6a2.3 2.3 0 1 0 0 4.6A2.3 2.3 0 0 0 14 9zm5 6h4v1.8c.7-1.2 1.9-2.1 3.8-2.1 4 0 4.8 2.6 4.8 6V28h-4v-6.5c0-1.6 0-3.6-2.2-3.6s-2.5 1.7-2.5 3.5V28h-4V15z"
                />
              </svg>
            </span>
          </div>

          <div className="hidden md:block border-l  border-white h-5"></div>

          {/* Phone + Email */}

          <div className="hidden md:flex gap-3 items-center">
         <span className="flex items-center gap-2">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="22"
    viewBox="0 0 24 24"
      fill="#FFFFFF"
    stroke="#FFFFFF"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.19 18a19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.09 3.18 2 2 0 0 1 4.08 1h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.06 8.94a16 16 0 0 0 6 6l1.31-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92z" />
  </svg>

  <span>+91 8452826916</span>
</span>
          <span className="flex items-center gap-2">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
     stroke="currentColor"
    className="shrink-0"
  >
    <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
  </svg>

  <span>info@hikerwolf.com</span>
</span>
          </div>
        </div>

        {/* Login */}
        <div className="ml-auto font-Arial font-bold text-lg  md:ml-0">
          Login/Signup
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="bg-white px-3 md:px-5 py-3 flex items-center justify-between">
        {/* Logo */}
        <div>
          <img
            src={image}
            alt="Wilderway Logo"
            className="w-36 md:w-44 h-12 object-contain"
          />
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8 font-bold text-sm text-slate-800">
          <li className="text-blue-600 border-b-2 border-sky-400 py-4 cursor-pointer">
            Home
          </li>

          <li className="cursor-pointer">About Us</li>
          <li className="cursor-pointer">Group Trips</li>
          <li className="cursor-pointer">Custom Trips</li>
          <li className="cursor-pointer">Contact Us</li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden border border-gray-300 px-3 py-2 text-sm font-semibold"
        >
          {open ? "✕ Close" : "☰ Menu"}
        </button>
      </nav>

      {/* Mobile Links */}
      {open && (
        <ul className="md:hidden bg-white shadow-md p-4 flex flex-col gap-4 font-semibold text-sm text-slate-800">
          <li onClick={() => setOpen(false)}>Home</li>
          <li onClick={() => setOpen(false)}>About Us</li>
          <li onClick={() => setOpen(false)}>Group Trips</li>
          <li onClick={() => setOpen(false)}>Custom Trips</li>
          <li onClick={() => setOpen(false)}>Contact Us</li>
        </ul>
      )}
    </>
  );
}

export default Navbar;
