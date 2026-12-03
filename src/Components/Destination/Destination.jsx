import Kasol from "../Destination/Kasol.avif";
import Udaipur from "../Destination/Udaipur.jpg";
import Jaipur from "../Destination/Jaipur.avif";
import Traveller from "../Traveller/Traveller";

function Destination() {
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
  ];

  return (
    <>
      <div className="w-full bg-white mt-10 px-4 sm:px-8 lg:px-20 py-12 flex flex-col items-center gap-8">
        <div className="w-full flex flex-col gap-2 items-center text-center">
          <h1 className="text-xl lg:text-5xl font-bold text-[#294665]">
            Explore By Destination
          </h1>
          <div>
            <h1>
              Browse trips by the
              <span className="hidden lg:inline">
                {" "}
                places you want to visit
              </span>
              <span className="lg:hidden"> Places</span>
            </h1>

         
          </div>
        </div>

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:px-7 lg:grid-cols-3 gap-6">
          {images.map((item) => (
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
      </div>

      <Traveller />
    </>
  );
}

export default Destination;
