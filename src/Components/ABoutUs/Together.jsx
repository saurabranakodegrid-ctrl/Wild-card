import React from "react";
import image1 from "./image1.png";
import image2 from "./image2.png";
import image3 from "./image3.png";
import image4 from "./image4.png";

function Together() {
  const images = [image1, image2, image3, image4];

  return (
    <div className="bg-white grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-8 py-1 items-center">

    
      <div className="px-2 lg:px-[150px] lg:py-[1px] flex flex-col gap-3">
        <h2 className="text-blue-600 text-sm font-semibold">Who we are</h2>

        <h1 className="text-3xl lg:text-4xl font-bold text-[#0f2a4a]">
          See India together
        </h1>

        <p className="text-gray-600 leading-7 max-w-md">
          Wilderway brings people together to explore India. Join a scheduled
          group trip or a private getaway around your dates, interests, and pace.you'll meet like-minded travelers, local guides, and the people who make each destination unique.
        </p>
      </div>

    
      <div className="grid grid-cols-2 gap-3 px-6 lg:pr-[150px] lg:justify-self-end w-full lg:max-w-3xl">

       
        <div className="flex flex-col gap-3">
          <img
            src={images[0]}
            alt="Dal Lake"
            className="w-full h-36 lg:h-45 object-cover rounded-xl"
          />
          <img
            src={images[2]}
            alt="River"
            className="w-full h-28 lg:h-35 object-cover rounded-xl"
          />
        </div>

       
        <div className="flex flex-col gap-3 mt-6 lg:mt-10">
          <img
            src={images[1]}
            alt="Sunset"
            className="w-full h-28 lg:h-35 object-cover rounded-xl"
          />
          <img
            src={images[3]}
            alt="Amer Fort"
            className="w-full h-36 lg:h-45 object-cover rounded-xl"
          />
        </div>

      </div>
    
    </div>
  );
}

export default Together;