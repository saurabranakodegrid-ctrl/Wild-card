import Explore from "../Explore/Explore";
import Image1 from "../HeroSection/photo-1501785888041-af3ef285b470.avif";

function Hero() {
  return (
    <>
      <section className="grid grid-cols-1">
        {/* Image */}
        <img
          src={Image1}
          alt="Travelers looking at snowy mountains"
          className="col-start-1 row-start-1 w-full h-[400px] sm:h-[450px] lg:h-[600px] object-cover object-center"
        />

        {/* Dark overlay */}
        <div className="col-start-1 row-start-1 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />

        {/* Text */}
        <div className="col-start-1 row-start-1 self-end z-10 text-white px-5 pb-5 sm:px-10 sm:pb-8 lg:px-32 lg:pb-8">
          <h1 className="text-3xl sm:text-5xl lg:text-7xl font-bold leading-tight sm:leading-tight lg:leading-[1.1]">
            The best journeys
            <br />
            are shared.
          </h1>

          <p className="mt-3 lg:mt-4 max-w-[240px] sm:max-w-none text-base sm:text-xl lg:text-2xl">
            Explore new places and meet people who love to travel.
          </p>
        </div>
      </section>

      {/* <Explore /> */}
    </>
  );
}

export default Hero;