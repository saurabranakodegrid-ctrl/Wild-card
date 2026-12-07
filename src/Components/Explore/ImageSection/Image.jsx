import { useState } from "react";
import image1 from "../kashmir.png";
import image2 from "./kullumanali.png";
import image3 from "../kedarnath.png";
import image4 from "../Dharamshala.avif";
import image5 from "../Jaipur.jpg";
import image6 from "../Rajasthan.jpg";
import { Link } from "react-router-dom";


export const trips = [
  {
    id: 1, image: image1, title: "Trip to Kashmir", location: "Kashmir, India",
    duration: "6 days / 5 nights", price: "₹19,999",
    description: "From a shikara ride on Dal Lake to mountain views in Gulmarg, explore Kashmir at an easy pace with a small group.",
    highlights: ["Dal Lake shikara ride", "Gulmarg", "Pahalgam", "Houseboat stay"],
    itinerary: [
      { title: "Arrive in Srinagar", detail: "Airport pickup, check-in and evening free time near Dal Lake." },
      { title: "Dal Lake and Srinagar", detail: "Shikara ride, Mughal gardens and local market visit." },
      { title: "Day trip to Gulmarg", detail: "Gondola ride and meadows with mountain views." },
      { title: "Explore Pahalgam", detail: "Betaab Valley, Aru Valley and riverside stops." },
      { title: "Srinagar and houseboat stay", detail: "Return to Srinagar and spend the night on a houseboat." },
      { title: "Depart Srinagar", detail: "Breakfast and drop at the airport." },
    ],
    inclusions: "Stays, select meals, transfers",
    exclusions: "Flights and optional activities",
  },
  {
    id: 2, image: image2, title: "Kasol, Kullu & Manali", location: "Himachal Pradesh, India",
    duration: "8 days / 7 nights", price: "₹16,499",
    description: "Riverside cafes in Kasol, rafting in Kullu and snow views in Manali, all in one trip.",
    highlights: ["Kasol cafes", "Kullu rafting", "Solang Valley", "Old Manali"],
    itinerary: [
      { title: "Arrive in Kasol", detail: "Check-in and relaxed evening by the Parvati river." },
      { title: "Kheerganga or Tosh", detail: "Short trek or village visit with free time." },
      { title: "Kasol to Kullu", detail: "Drive to Kullu and visit local temples." },
      { title: "River rafting", detail: "Rafting on the Beas river, then local sightseeing." },
      { title: "Kullu to Manali", detail: "Drive to Manali and evening at Mall Road." },
      { title: "Solang Valley", detail: "Snow and adventure activities." },
     
    ],
    inclusions: "Stays, breakfast, transfers",
    exclusions: "Flights, rafting and activity charges",
  },
  {
    id: 3, image: image3, title: "Kedarnath, Chopta & Rishikesh", location: "Uttarakhand, India",
    duration: "9 days / 8 nights", price: "₹20,999",
    description: "A spiritual and scenic Himalayan journey from Rishikesh to Kedarnath and Chopta.",
    highlights: ["Kedarnath Temple", "Chopta", "Ganga aarti", "Rishikesh rafting"],
    itinerary: [
      { title: "Arrive in Haridwar", detail: "Pickup and Ganga aarti in the evening." },
      { title: "Haridwar to Guptkashi", detail: "Scenic drive through the hills." },
      { title: "Trek to Kedarnath", detail: "Begin the trek from Gaurikund." },
      { title: "Kedarnath darshan", detail: "Morning darshan and trek back." },
      { title: "Guptkashi to Chopta", detail: "Drive to Chopta, the mini Switzerland." },
      { title: "Tungnath and Chandrashila", detail: "Optional trek with panoramic views." },
    
    ],
    inclusions: "Stays, breakfast and dinner, transfers",
    exclusions: "Helicopter, pony charges, rafting",
  },
  {
    id: 4, image: image4, title: "Trip to Dharamshala", location: "Dharamshala, Himachal Pradesh",
    duration: "3 days / 2 nights", price: "₹8,999",
    description: "A short mountain break with monasteries, cafes and views of the Dhauladhar range.",
    highlights: ["McLeod Ganj", "Triund view", "Bhagsu waterfall", "Tibetan cafes"],
    itinerary: [
      { title: "Arrive in Dharamshala", detail: "Check-in and walk around McLeod Ganj." },
      { title: "Local sightseeing", detail: "Dalai Lama Temple, Bhagsu waterfall and Naddi view point." },
      { title: "Depart Dharamshala", detail: "Breakfast and drop." },
    ],
    inclusions: "Stays, breakfast, transfers",
    exclusions: "Travel to Dharamshala, lunch and dinner",
  },
  {
    id: 5, image: image5, title: "Trip to Jaipur", location: "Jaipur, Rajasthan",
    duration: "4 days / 3 nights", price: "₹11,999",
    description: "Explore forts, palaces and bazaars of the Pink City with a small group.",
    highlights: ["Amer Fort", "City Palace", "Hawa Mahal", "Local bazaars"],
    itinerary: [
      { title: "Arrive in Jaipur", detail: "Check-in and evening at Chokhi Dhani." },
      { title: "Amer Fort and Jal Mahal", detail: "Fort tour and photo stops." },
      { title: "City Palace and Hawa Mahal", detail: "Palace visit and bazaar shopping." },
      { title: "Depart Jaipur", detail: "Breakfast and drop." },
    ],
    inclusions: "Stays, breakfast, transfers",
    exclusions: "Flights, monument entry tickets",
  },
  {
    id: 6, image: image6, title: "Trip to Rajasthan", location: "Rajasthan, India",
    duration: "5 days / 4 nights", price: "₹14,999",
    description: "Palaces, lakes and desert culture across the best of Rajasthan.",
    highlights: ["Jaipur", "Udaipur lakes", "Jodhpur fort", "Desert evening"],
    itinerary: [
      { title: "Arrive in Jaipur", detail: "Check-in and local market walk." },
      { title: "Jaipur sightseeing", detail: "Amer Fort, City Palace and Hawa Mahal." },
      { title: "Jaipur to Udaipur", detail: "Drive and evening boat ride on Lake Pichola." },
      { title: "Udaipur to Jodhpur", detail: "Visit Mehrangarh Fort." },
      { title: "Depart Jodhpur", detail: "Breakfast and drop." },
    ],
    inclusions: "Stays, breakfast, transfers",
    exclusions: "Flights, entry tickets, activities",
  },
];

function Image() {
  const [visible, setVisible] = useState(3);

  return (
    <>
      <div className="w-full flex flex-col gap-6 items-center px-4 lg:px-30">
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
                  <Link to ={`explore/${item.id}`}>
                  <button
                    type="button"
                    className="px-3 py-2 text-sm bg-blue-800 text-white font-bold whitespace-nowrap"
                  >
                    View Details
                  </button>
                  </Link>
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

   
    </>
  );
}

export default Image;