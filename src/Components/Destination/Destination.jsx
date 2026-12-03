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
      description: "Rajsthan",
    },
  ];
  return (
    <>
      <div className="bg-white mt-15 p-15 flex flex-col items-center justify-center gap-8">
        <div className=" flex w-[100%] flex-col  gap-2 text-lg  items-center justify-center">
          <h1 className="text-2xl font-bold text-[#294665]">
            Explore By Destination
          </h1>
        <p className="text-lg  text-[#61738b]">
          Browse trips by the places you want to visit
        </p>
      </div>
      <div className="flex items-center justify-center gap-4 flex-wrap">
        {images.map((item, index) => (
          <div className="flex flex-col overflow-hidden  shadow-md min-h-[250px]" key={index}>
            <img
              src={item.image}
              className="h-[300px] w-[350px] object-cover"
            />{" "}
            <div className="flex justify-between px-3 items-center">
              <div className=" py-3">
                <h2 className="text-xl font-bold">{item.title} </h2>
                <p className=" text-[#61738b] text-sm"> {item.description} </p>
              </div>
              <div>
                <svg
                svg className="text-blue-600"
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
    <Traveller/>
    </>
  );
}

export default Destination;
