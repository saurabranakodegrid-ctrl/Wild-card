import image from "./Image.png";
import Together from "./Together";

function About() {
  return (
    <>
      <div className="relative w-full">
        <img
          src={image}
          alt="Kullu Manali"
          className="block w-full h-[240px] sm:h-[300px] lg:h-[600px] object-cover object-[20%_30%]"
        />
        <div className="absolute inset-0 flex flex-col justify-end gap-2 bg-gradient-to-t from-black/70 to-transparent px-6 pb-2 lg:px-[120px] lg:pb-12 text-white">
          <h1 className="text-2xl md:text-6xl  font-bold">
            About WilderWays <span className="hidden lg:inline"> Travels </span>
          </h1>
          <p className="text-[15px] gap-2.5 [word-spacing:3px]   md:text-xl">
            Small group travels and custom <br className=" lg:hidden" />{" "}
            getaways across India
          </p>
        </div>
      </div>
    </>
  );
}

export default About;
