import { Link } from "react-router-dom";
function Footer() {
  return (
    <div className="bg-blue-950 p-3 lg:px-22 lg:p-10">

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Logo */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-full bg-sky-400 flex items-center justify-center shrink-0">
              <svg width="40" height="40" viewBox="0 0 30 30" fill="none">
                <path d="M3 23L12 8L17 16L21 11L28 23H3Z" fill="#172554" />
              </svg>
            </div>

            <div>
              <h2 className="text-white text-2xl font-bold font-serif">
                Wilderway
              </h2>
              <p className="text-white tracking-[3px]">TRAVEL</p>
            </div>
          </div>

          <p className="text-white">
            Group Trips and custom getaways across India
          </p>
        </div>

        {/* Explore and Get In Touch */}
        <div className="grid grid-cols-2 gap-3 lg:col-span-2">

          {/* Explore */}
          <div className="text-white font-bold">
            <h1>Explore</h1>

<ul className="flex flex-col gap-y-2 mt-3 font-light text-gray-300">
  <li><Link to="/" className="hover:text-sky-400">Home</Link></li>
  <li><Link to="/about" className="hover:text-sky-400">About Us</Link></li>
  <li><Link to="/group-trips" className="hover:text-sky-400">Group Trips</Link></li>
  <li><Link to="/custom-trips" className="hover:text-sky-400">Custom Trips</Link></li>
  <li><Link to="/contact" className="hover:text-sky-400">Contact Us</Link></li>
</ul>

            {/* Mobile Icons - Explore ke niche */}
            <div className="flex items-center gap-3 mt-5 lg:hidden">
              <SocialIcons />
            </div>
          </div>

          {/* Get In Touch */}
          <div className="text-white font-bold min-w-0">
            <h1>Get In Touch</h1>

            <ul className="flex flex-col gap-y-2 mt-3 font-light text-gray-300">
              <li>+91 1234567890</li>
              <li className="break-all">wilderway@yopmail.com</li>
            </ul>

            {/* Desktop Icons - Get In Touch ke niche */}
            <div className="hidden lg:flex items-center gap-3 mt-5">
              <SocialIcons />
            </div>
          </div>

        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-sky-400/20 mt-6 pt-4">
        <p className="text-gray-300 px-2">
          © Wilderway Travels
        </p>
      </div>

    </div>
  );
}


// Social Icons Component
function SocialIcons() {
  return (
    <>
      {/* Facebook */}
      <a href="#" className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
          <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4z" />
        </svg>
      </a>

      {/* Instagram */}
      <a href="#" className="w-9 h-9 flex items-center justify-center shrink-0">
        <svg width="29" height="29" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="#3B82F6" />
        </svg>
      </a>

      {/* LinkedIn */}
      <a href="#" className="w-9 h-9 rounded-full border-2 border-blue-500 flex items-center justify-center shrink-0">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="#3B82F6">
          <path d="M5 9h3v10H5zM6.5 5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM11 9h3v1.5c.5-1 1.5-1.7 3-1.7 3 0 3 2.2 3 4.5V19h-3v-5c0-1.2 0-2.5-1.5-2.5S14 12.7 14 14v5h-3z" />
        </svg>
      </a>
    </>
  );
}

export default Footer;
