import Sidebar from "./Sidebar";
import kashmir from "./kashmir.jpg";
import { Link } from "react-router-dom";

function Profile() {
  return (
    <div className="bg-blue-50 px-4 sm:px-8 lg:px-16 xl:px-[150px] pb-10">
      {/* Heading */}
      <div className="py-5">
        <h1 className="text-2xl sm:text-4xl font-bold text-blue-950">
          My Profile
        </h1>
        <p className="text-sm text-gray-600 mt-1">
          Manage your account and trip bookings.
        </p>
      </div>

      {/* Grid: Sidebar left, content right */}
      <div className="grid grid-cols-1 lg:grid-cols-[256px_1fr] gap-6 items-start">
        <Sidebar />

        <div className="flex flex-col gap-5 min-w-0">
          {/* Card 1: Personal details */}
          <div className="bg-white border border-blue-100 rounded-md p-5">
            <h2 className="text-lg font-bold text-blue-950 pb-2 border-b border-blue-100">
              Personal details
            </h2>

            <form className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs text-gray-500">Full name</label>
                <input
                  type="text"
                  defaultValue="Aanya Mehta"
                  className="w-full px-3 py-2 text-sm border border-blue-100 rounded-sm"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs text-gray-500">Email address</label>
                <input
                  type="email"
                  defaultValue="aanya@example.com"
                  className="w-full px-3 py-2 text-sm border border-blue-100 rounded-sm"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs text-gray-500">Mobile number</label>
                <input
                  type="tel"
                  placeholder="Enter your mobile number"
                  className="w-full px-3 py-2 text-sm border border-blue-100 rounded-sm"
                />
              </div>

              <div className="sm:col-span-2 flex justify-center mt-2">
                <button
                  type="submit"
                  className="text-xs font-bold px-8 py-2.5 bg-[#1558b0] text-white rounded-sm"
                >
                  Update Profile
                </button>
              </div>
            </form>
          </div>

          {/* Card 2: My trips */}
          <div className="bg-white border border-blue-100 rounded-md p-5">
            <h2 className="text-lg font-bold text-blue-950 mb-4">My trips</h2>

            <div className="flex gap-4">
              <img
                src={kashmir}
                alt="Trip to Kashmir"
                className="w-24 h-16 sm:w-36 sm:h-20 object-cover shrink-0"
              />
              <div>
                <h3 className="font-bold text-blue-950 text-sm">
                  Trip to Kashmir
                </h3>
                <p className="text-xs text-gray-500 mt-1">6 days / 5 nights</p>
                <Link
                  to="/my-trips"
                  className="inline-block text-xs font-bold text-[#1558b0] mt-2"
                >
                  View booking
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;