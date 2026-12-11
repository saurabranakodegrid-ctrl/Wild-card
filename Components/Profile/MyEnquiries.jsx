import React from "react";
import Sidebar from "./Sidebar";
import kashmir from "./kashmir.jpg";
import Kullumanali from "./Kullumanali.avif";
import kedar from "./32.jpg";

function MyEnquiries() {
  const enquiries = [
    {
      id: "ENQ-1042",
      title: "Trip to Kashmir",
      image: kashmir,
      sentDate: "2 Dec 2026",
      message: "Waiting for a callback",
      message2: "Received",
      color: "bg-blue-100",
      Butto: "View enquiry",
    },
    {
      id: "ENQ-1087",
      title: "Kasol, Kullu & Manali",
      image: Kullumanali,
      sentDate: "26 Nov 2026",
      message: "Wilderway has been in touch",
      message2: "In discussion",
      color: "bg-orange-50",
      Butto: "View enquiry",
    },
    {
      id: "ENQ-0916",
      title: "Kedarnath, Chopta & Rishikesh",
      image: kedar,
      sentDate: "3 Oct 2026",
      message: "Enquiry closed",
      message2: "Closed",
      color: "bg-blue-50",
      Butto: "View enquiry",
    },
  ];

  return (
    <div className="bg-blue-50 px-4 sm:px-8 lg:px-16 xl:px-[150px] pb-10">
      {/* Heading */}
      <div className="py-5">
        <h1 className="text-2xl sm:text-4xl font-bold text-blue-950">
          My Enquiries
        </h1>

        <p className="text-sm sm:text-base text-gray-500 mt-1">
          Track the trip enquiries you have sent
          <span className="hidden sm:inline"> to Wilderway</span>.
        </p>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[256px_1fr] items-start">
        <Sidebar />

        <div className="min-w-0">
          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            <button className="bg-[#1558b0] border border-[#1558b0] text-white px-3 py-1.5 text-sm font-bold">
              All enquiries
            </button>

            <button className="bg-white border border-blue-100 text-[#1558b0] px-3 py-1.5 text-sm font-bold">
              Open
            </button>

            <button className="bg-white border border-blue-100 text-[#1558b0] px-3 py-1.5 text-sm font-bold">
              Closed
            </button>
          </div>

          {/* Enquiry Cards */}
          <div className="py-4 space-y-3">
            {enquiries.map((item) => (
              <div
                className="grid grid-cols-[76px_1fr] sm:grid-cols-[174px_1fr_auto] sm:grid-rows-[auto_auto_1fr] gap-x-3 sm:gap-x-4 gap-y-2 p-3 sm:p-4 bg-white border border-blue-100"
                key={item.id}
              >
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-[68px] sm:h-[120px] object-cover sm:row-span-3"
                />

                {/* Trip Details */}
                <div className="min-w-0">
                  <h2 className="text-sm sm:text-xl font-bold text-blue-950">
                    {item.title}
                  </h2>

                  <p className="text-gray-500 text-xs sm:text-sm mt-1 sm:mt-2">
                    <span className="block sm:inline">
                      Sent {item.sentDate}
                    </span>
                    <span className="hidden sm:inline mx-2">|</span>
                    <span className="block sm:inline">{item.id}</span>
                  </p>
                </div>

                <p className="col-span-2 sm:col-span-1 sm:col-start-2 text-gray-500 text-xs sm:text-sm">
                  {item.message}
                </p>

                {/* Status and Button */}
                <div className="col-span-2 flex items-center justify-between sm:col-span-1 sm:col-start-3 sm:row-start-1 sm:row-span-3 sm:flex-col sm:items-end">
                  <p
                    className={`w-28 text-center py-1.5 text-xs font-bold text-blue-950 ${item.color}`}
                  >
                    {item.message2}
                  </p>

                  <button className="bg-[#1558b0] text-white w-[134px] py-2 text-xs sm:text-sm font-bold">
                    {item.Butto}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="w-full max-w-6xl mx-auto flex gap-3 items-center justify-center">
        <button className="text-[#1558b0] px-4 py-1 font-bold bg-white border border-slate-400 rounded-xl">
          Prev
        </button>
        <div className="flex gap-2">
          {[1, 2, 3, 4].map((num) => (
            <button key={num} className="bg-white gap-2 text-[#1558b0]  px-4 py-1">
                 {num}
            </button>
          ))}
       
        </div>
        <button className="text-[#1558b0] font-bold px-4 py-1 bg-white border border-slate-400 rounded-xl">
          Next
        </button>
      </div>
    </div>
  );
}

export default MyEnquiries;
