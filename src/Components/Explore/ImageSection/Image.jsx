import image1 from "../kashmir.png";
import image2 from "../kullumanali.png";
import image3 from "../kedarnath.png";
import { useState } from "react";
import image5 from "../Jaipur.jpg";
import image4 from "../Jaipur.jpg";
import image6 from "../Rajasthan.jpg";
import Icons from "../../Iconss/Iconns";

function Image() {
  const [visible, setvisible] = useState(3);
  const trips = [
    {
      id: 1,
      image: image1,
      title: "Trip to Kashmir",
      location: "Kashmir, India",
      duration: "6 days / 5 nights",
      price: "₹19,999",
    },
    {
      id: 2,
      image: image2,
      title: "Kasol, Kullu & Manali",
      location: "Himachal Pradesh, India",
      duration: "8 days / 7 nights",
      price: "₹16,499",
    },
    {
      id: 3,
      image: image3,
      title: "Kedarnath, Chopta & Rishikesh",
      location: "Uttarakhand, India",
      duration: "9 days / 8 nights",
      price: "₹20,999",
    },
    {
      id: 4,
      image: image4,
      title: "Trip to Dharamshala",
      location: "Dharamshala, Himachal Pradesh",
      duration: "3 days / 2 nights",
      price: "₹8,999",
    },
    {
      id: 5,
      image: image5,
      title: "Trip to Jaipur",
      location: "Jaipur, Rajasthan",
      duration: "4 days / 3 nights",
      price: "₹11,999",
    },
    {
      id: 6,
      image: image6,
      title: "Trip to Rajasthan",
      location: "Rajasthan, India",
      duration: "5 days / 4 nights",
      price: "₹14,999",
    },
  ];
  const viewMore = () => {
    setvisible((prev) => prev + 3);
  };
  const less = () => {
    setvisible(3);
  };

  return (
    <>
    <div className="flex flex-col gap-6 items-center">
      {/* Cards */}
      <div className="flex flex-wrap gap-4 justify-center items-center">
        {trips.slice(0, visible).map((item) => (
          <div
            className="flex flex-col mt-2 min-h-80 overflow-hidden shadow-2xl rounded-lg"
            key={item.id}
          >
            <img
              src={item.image}
              className="h-50 w-[300px] object-cover"
              alt={item.title}
            />

            <div className="ml-3 mt-2">
              <div className="flex flex-col gap-y-2">
                <h2 className="text-2xl font-bold">{item.title}</h2>
                <p className="text-lg gap-2 flex items-center font-serif">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>{item.location} </span>
                </p>
                <p className="text-lg flex items-center gap-2 font-serif">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </svg>
 
               <span>   {item.duration} </span>
                </p>
              </div>

              <div className="flex mt-4 mb-2 justify-between items-center w-full">
                <h3 className="text-xl font-bold">{item.price}</h3>

                <button className="px-5 py-3 text-lg mr-3 bg-blue-800 text-white font-bold">
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {visible < trips.length && (
        <button
          onClick={viewMore}
          className="px-10 py-5  text-2xl bg-blue-800 text-white font-bold rounded-lg"
        >
          View More
        </button>
      )}
      {visible > 3 && (
        <button
          onClick={less}
          className="px-10 py-5  text-2xl bg-blue-800 text-white font-bold rounded-lg"
        >
          Less...
        </button>
      )}
  
    </div>
        <Icons />
  </>
  );
}

export default Image;
