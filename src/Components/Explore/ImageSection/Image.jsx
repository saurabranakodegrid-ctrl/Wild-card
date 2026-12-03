import { useState } from "react";
import image1 from "../kashmir.png";
import image2 from "../kullumanali.png";
import image3 from "../kedarnath.png";
import image4 from "../Jaipur.jpg";
import image5 from "../Jaipur.jpg";
import image6 from "../Rajasthan.jpg";
import Icons from "../../Iconss/Iconns";

const trips = [
  { id: 1, image: image1, title: "Trip to Kashmir", location: "Kashmir, India", duration: "6 days / 5 nights", price: "₹19,999" },
  { id: 2, image: image2, title: "Kasol, Kullu & Manali", location: "Himachal Pradesh, India", duration: "8 days / 7 nights", price: "₹16,499" },
  { id: 3, image: image3, title: "Kedarnath, Chopta & Rishikesh", location: "Uttarakhand, India", duration: "9 days / 8 nights", price: "₹20,999" },
  { id: 4, image: image4, title: "Trip to Dharamshala", location: "Dharamshala, Himachal Pradesh", duration: "3 days / 2 nights", price: "₹8,999" },
  { id: 5, image: image5, title: "Trip to Jaipur", location: "Jaipur, Rajasthan", duration: "4 days / 3 nights", price: "₹11,999" },
  { id: 6, image: image6, title: "Trip to Rajasthan", location: "Rajasthan, India", duration: "5 days / 4 nights", price: "₹14,999" },
];

function Image() {
  const [visible, setVisible] = useState(3);

  return (
    <>
      <div className="w-full flex flex-col gap-6 items-center px-4 lg:px-[98px]">
        {/* Cards */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {trips.slice(0, visible).map((item) => (
            <div
              key={item.id}
              className="min-w-0 flex flex-col mt-2 overflow-hidden shadow-2xl rounded-lg bg-white"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full lg:h-84 object-cover"
              />

              {/* Left: details, Right: price + button */}
              <div className="flex flex-1 justify-between items-start gap-2 p-3">
                <div className="min-w-0 flex flex-col gap-y-2">
                  <h2 className="text-lg font-bold">{item.title}</h2>

                  <p className="flex items-center gap-2 text-sm font-serif">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <span>{item.location}</span>
                  </p>

                  <p className="flex items-center gap-2 text-sm font-serif">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6v6l4 2" />
                    </svg>
                    <span>{item.duration}</span>
                  </p>
                </div>

                <div className="shrink-0 mt-3 flex flex-col items-end gap-3">
                  <h3 className="text-lg font-bold">{item.price}</h3>
                  <button
                    type="button"
                    className="px-3 py-2 text-sm bg-blue-800 text-white font-bold whitespace-nowrap"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {visible < trips.length && (
          <button
            type="button"
            onClick={() => setVisible((prev) => prev + 3)}
            className="px-4 py-3 text-xl bg-blue-800 text-white font-bold rounded-lg"
          >
            View More
          </button>
        )}

        {visible > 3 && (
          <button
            type="button"
            onClick={() => setVisible(3)}
            className="px-4 py-3 text-xl bg-blue-800 text-white font-bold rounded-lg"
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