
import Image from "../Explore/ImageSection/Image"
function Explore() {
  return (
    <>
      <div className="bg-white py-15 flex flex-col gap-y-2 items-center justify-center text-xs gap-2">
        <h1 className="text-2xl sm:text-4xl font-bold text-[#0b2a52] text-center">
          Explore{" "}
          <span className="font-Segoe UI font-Regular"> popular trips </span>
        </h1>
        <p
          className="mt-1 text-sm sm:text-base text-[#61738b] text-center"
        >
          Find your next group getaway
        </p>
        <Image />
      </div>
    </>
  );
}

export default Explore;
