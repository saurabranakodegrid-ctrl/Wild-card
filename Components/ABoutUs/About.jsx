import image from "./Image.png";

function About() {
  return (
    <div className="relative w-full">
      <img
        src={image}
        alt="Kullu Manali"
        className="block w-full h-[240px] sm:h-[300px] lg:h-[600px] object-cover object-[20%_30%]"
      />

      <div className="absolute bottom-0 left-1/3 -translate-x-4/9 w-[90%] sm:w-[63%] bg-[#16161c]/85 px-5 py-4 sm:pl-10 sm:pr-12 sm:py-8 text-center text-white font-['Lora',serif]">
        <h1 className="text-xl sm:text-2xl flex items-start lg:text-[32px] font-bold">
          About WilderWays Travels
        </h1>
        <p className="mt-1 text-sm flex items-start lg:text-lg">
          Small group travels and custom getaways across India
        </p>
      </div>
    </div>
  );
}

export default About;