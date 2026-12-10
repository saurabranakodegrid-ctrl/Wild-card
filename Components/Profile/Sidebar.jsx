import { useState } from "react";
import { NavLink } from "react-router-dom";

const linkClass = ({ isActive }) =>
  `block text-sm px-3 py-2.5 ${
    isActive ? "bg-blue-50 font-semibold text-blue-950" : "text-gray-800"
  }`;

function Sidebar() {
  const [popup, setpopup] = useState(false);

  return (
    <div className="hidden lg:flex flex-col gap-3">
      <div className="flex items-center gap-4 p-5 bg-white border border-blue-100 rounded-md">
        <div className="w-14 h-14 rounded-full bg-blue-100 text-blue-700 font-semibold flex items-center justify-center">
          AM
        </div>
        <div>
          <h2 className="font-bold text-blue-950">Aanya Mehta</h2>
          <p className="text-sm text-gray-500">Sample account</p>
        </div>
      </div>

      <div className="bg-white border border-blue-100 rounded-md p-3">
        <NavLink to="/profile" className={linkClass}>
          My Profile
        </NavLink>
        <NavLink to="/my-trips" className={linkClass}>
          My Trips
        </NavLink>
        <NavLink to="/change-password" className={linkClass}>
          Change password
        </NavLink>

        <button
          onClick={() => setpopup(true)}
          className="block w-full text-left text-sm px-3 py-2.5 font-bold text-[#1558b0]"
        >
          Log out
        </button>
      </div>

      {popup && (
        <div className="fixed inset-0 flex justify-center items-center z-50 bg-slate-100/70">
          <div className="flex flex-col items-center justify-center space-y-5 bg-white w-[500px] border border-slate-200  h-[250px] ">
            <h2 className="font-bold text-2xl text-blue-900">
              Are you sure to want to logout?
            </h2>
            <div className="flex justify-center gap-4">
              <button
                className="hover:bg-blue-500 hover:scale-110 transition-all duration-300 font-bold text-xl ease-in-out hover:p-2"
                onClick={() => setpopup(false)}
              >
                LogOut
              </button>
              <button
                className="hover:bg-blue-500 hover:scale-110 transition-all duration-300 font-bold text-xl ease-in-out hover:p-2"
                onClick={() => setpopup(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Sidebar;
