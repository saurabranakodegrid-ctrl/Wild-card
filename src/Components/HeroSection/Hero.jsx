import Explore from "../Explore/Explore";
import Image1 from "../HeroSection/photo-1501785888041-af3ef285b470.avif";

function Hero() {
  return (
    <div>
      <div className="grid grid-cols-1 grid-rows-1">

        {/* Image */}
        <img
          src={Image1}
          alt="Hero Image"
          className="col-start-1 row-start-1 w-full h-[360px] sm:h-[450px] lg:h-[550px] object-cover"
        />

        {/* Dark overlay */}
        <div className="col-start-1 row-start-1 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

        {/* Text */}
        <div className="col-start-1 row-start-1 self-end pb-6 sm:pb-10 lg:pb-16 px-5 md:px-10 text-white z-10">

          <h1 className="text-3xl sm:text-5xl lg:text-6xl max-w-[320px] sm:max-w-[70%] font-bold leading-tight">
            The best journeys are shared.
          </h1>

          <p className="text-base sm:text-xl mt-3 max-w-[220px] sm:max-w-none">
            Explore new places and meet people who love to travel.
          </p>

        </div>
      </div>

      <Explore />
    </div>
  );
}

export default Hero;