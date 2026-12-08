import { useState } from "react";
import { useParams } from "react-router-dom";
import { trips } from "../Explore/ImageSection/Image";
import { treks } from "../NavTrips/Navtrips";

function GroupTrip() {
  const { id } = useParams();
  // "g-1" jaisi id Group Trips ki hai, baaki Home ki
  const groupTrip = treks.find((t) => `g-${t.id}` === id);
  const trip = groupTrip
    ? { ...groupTrip, price: `₹${groupTrip.price.toLocaleString("en-IN")}` }
    : trips.find((t) => t.id === Number(id));
  const [openDay, setOpenDay] = useState(null);

  if (!trip) return <p className="p-10">Trip nahi mili</p>;

  return (
    <div className="max-w-[1500px] mx-auto px-8 py-4">
      <img
        src={trip.image}
        alt={trip.title}
       className="block w-full h-[240px] sm:h-[300px]  lg:h-[500px] object-cover"
      />

      <div className="grid lg:grid-cols-3 gap-8 mt-6">
        {/* Left */}
        <div className="lg:col-span-2">
          <h1 className="text-4xl font-bold text-blue-950">{trip.title}</h1>
          <p className="text-blue-700 text-sm mt-2">
            {trip.location} | {trip.duration} | Group trip
          </p>
          <p className="mt-4 text-gray-500">{trip.description}</p>

          {trip.highlights && (
            <>
              <h2 className="text-xl font-bold mt-6">Trip highlights</h2>
              <p className="text-gray-500 text-sm">{trip.highlights.join(" / ")}</p>
            </>
          )}
          {trip.itinerary && (
            <>
              <h2 className="text-xl font-bold mt-8 mb-3">Itinerary</h2>
              <div className="flex flex-col gap-2">
                {trip.itinerary.map((day, i) => (
                  <div key={i}>
                    {/* Heading box */}
                    <button
                      type="button"
                      onClick={() => setOpenDay(openDay === i ? null : i)}
                      className="w-full flex items-center text-left border border-gray-200 rounded"
                    >
                      <span className="bg-blue-800 text-white font-bold px-4 py-3">
                        Day {i + 1}
                      </span>
                      <span className="flex-1 px-3 font-semibold">{day.title}</span>
                      <span className="px-3">{openDay === i ? "▲" : "▼"}</span>
                    </button>

                    {/* Detail box, heading ke bilkul niche */}
                    {openDay === i && (
                      <div className="border border-gray-200 border-t-0 rounded-b bg-blue-50 p-3 text-sm text-gray-600">
                        {day.detail}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Right */}
        <div className="flex flex-col gap-6">
          <div className="bg-blue-50 p-4 rounded">
            <p className="text-sm mb-2 text-gray-500">Starting from</p>
            <p className="text-2xl font-bold">
              {trip.price}{" "}
              <span className="text-sm font-normal">per person</span>
            </p>
          </div>

          <form className="bg-blue-50 p-4 rounded flex flex-col gap-3">
            <h3 className="text-3xl font-bold">Ask about this trip</h3>
            <p className="text-gray-600">Leave your details for a callback</p>

            <label className="font-bold ml-[5px]">Full Name</label>
            <input
              className="border border-gray-200 p-2 rounded bg-white"
              placeholder="Enter your Full name"
            />

            <label className="font-bold ml-[5px]">Destination</label>
            <input
              className="border border-gray-200 p-2 rounded bg-white"
              value={trip.title}
              readOnly
            />

            <label className="font-bold ml-[5px]">Mobile Number</label>
            <input
              className="border border-gray-200 p-2 rounded bg-white"
              placeholder="Mobile number"
            />

            <button
              type="button"
              className="bg-blue-800 text-white font-bold py-2 rounded"
            >
              Send enquiry
            </button>
          </form>

          {trip.inclusions && (
            <div>
              <h3 className="font-bold text-2xl">Inclusions & exclusions</h3>
              <p className="text-sm text-gray-600 mt-2">Included: {trip.inclusions}</p>
              <p className="text-sm mt-2 text-gray-600">Extra: {trip.exclusions}</p>
            </div>
          )}

          <div>
            <h1 className="font-bold text-2xl">Dates & Pricing</h1>
            <p className="text-[13px] text-gray-600">Departures dates to be confirmed</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GroupTrip;