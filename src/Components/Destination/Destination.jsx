import Kasol from "../Destination/Kasol.avif";
import Udaipur from "../Destination/Udaipur.jpg";
import Jaipur from "../Destination/Jaipur.avif";
import Rishikesh from "../Destination/Rishikesh.jpg";
import Chandrataal from "../Destination/Chandrtaal.png";
import Dehradun from "../Destination/Dehradun.webp";
import { useState } from "react";

function Destination() {
  const [show, setshow] = useState(3);

  const images = [
    {
      id: 1,
      image: Kasol,
      title: "Kasol",
      description: "Himachal Pradesh",
    },
    {
      id: 2,
      image: Udaipur,
      title: "Udaipur",
      description: "Rajasthan",
    },
    {
      id: 3,
      image: Jaipur,
      title: "Jaipur",
      description: "Rajasthan",
    },
    {
      id: 4,
      image: Rishikesh,
      title: "Rishikesh",
      description: "Uttarakhand",
    },
    {
      id: 5,
      image: Chandrataal,
      title: "Chandrataal",
      description: "Himachal Pradesh",
    },
    {
      id: 6,
      image: Dehradun,
      title: "Dehradun",
      description: "Uttarakhand",
    },
  ];
  const Loadmore = () => {
    setshow((prev) => prev + 3);
  };
  const ViewLess = () => {
    setshow(3);
  }

  return (
    <>
      <div className="w-full bg-white px-4  lg:px-18 py-15 flex flex-col items-center gap-8">
        <div className="w-full flex flex-col gap-2 items-center text-center">
          <h1 className="text-2xl sm:text-4xl font-bold text-[#0b2a52] text-center">
            Explore By Destination
          </h1>
          <div>
            <h1 className="mt-1 text-sm sm:text-base text-[#61738b] text-center">
              Browse trips by the
              <span className="hidden lg:inline">
                {" "}
                places you want to visit
              </span>
              <span className="lg:hidden"> Places</span>
            </h1>
          </div>
        </div>

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:px-20 lg:grid-cols-3 gap-6">
          {images.slice(0, show).map((item) => (
            <div
              className="w-full overflow-hidden shadow-md rounded-lg"
              key={item.id}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-[250px] sm:h-[280px] lg:h-[300px] object-cover"
              />

              <div className="flex justify-between px-4 items-center">
                <div className="py-4">
                  <h2 className="text-xl font-bold">{item.title}</h2>

                  <p className="text-[#61738b] text-sm">{item.description}</p>
                </div>

                <div>
                  <svg
                    className="text-blue-600"
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
        {show < images.length && (
          <button
            onClick={Loadmore}
            className="px-4 lg:px-8 py-2 text-xl bg-blue-800 text-white font-bold rounded-lg"
          >
        Load More
          </button>
        )}
        {show > 3 && (      
          <button
            onClick={ViewLess}
            className="px-4 lg:px-8 py-2 text-xl bg-blue-800 text-white font-bold rounded-lg"
          >
        View Less
          </button>
        )}
      </div>
    </>
  );
}

export default Destination;
