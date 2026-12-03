
import Image from "../Explore/ImageSection/Image"
function Explore() {
  return (
    <>
      <div className="bg-white mt-10 px-3 md:px-5 py-3 flex flex-col gap-y-2 items-center justify-center text-xs gap-2">
        <h1 className="text-2xl lg:text-5xl  text-[#294665]  font-Arial font-bold">
          Explore{" "}
          <span className="font-Segoe UI font-Regular"> popular trips </span>
        </h1>
        <p
          className="text-center font-family: 'Lato', sans-serif;
font-weight: 400; text-xl"
        >
          Find your next group getaway
        </p>
        <Image />
      </div>
    </>
  );
}

export default Explore;
