function Traveller() {
  const myReviews = [
    {
      id: 1,
      initials: "S1",
      name: "Sample Name 1",
      trip: "Kashmir group trip",
      rating: 5,
      text: "It was an amazing experience with Wilderway Travels. I booked a Honeymoon package with my wife in October 2023 and it was an amazing trip.",
    },
    {
      id: 2,
      initials: "S2",
      name: "Sample Name 2",
      trip: "Kasol, Kullu & Manali",
      rating: 5,
      text: "It was an amazing experience with Wilderway Travels. Thanks to Meenakshi as she was available to assist every step of the way.",
    },
    {
      id: 3,
      initials: "S3",
      name: "Sample Name 3",
      trip: "Jaipur city break",
      rating: 5,
      text: "It was an amazing experience with Wilderway Travels. She is very kind and helpful. Will refer Bajaj travels to all friends and family.",
    },
    
  ];

  return (
    <>
      <div className="flex flex-col items-center justify-center mt-15 gap-2">

        <h1 className="text-5xl font-bold text-blue-950 font-sans">
          What traveller say
        </h1>

        <p className="text-lg text-[#61738b]">
          Sample reviews for the design preview
        </p>

        <div className="flex flex-wrap justify-center gap-6 mt-8">

          {myReviews.map((item) => (
            <div
              key={item.id}
              className="w-[350px] bg-white shadow-lg rounded-xl p-6 border border-gray-100"
            >

              <div className="flex items-center gap-3">

                <div className="w-12 h-12 rounded-full bg-blue-950 text-white flex items-center justify-center font-bold">
                  {item.initials}
                </div>

                <div>
                  <h2 className="font-bold text-gray-800">
                    {item.name}
                  </h2>

                  <p className="text-sm text-gray-500">
                    {item.trip}
                  </p>
                </div>

              </div>

              <div className="text-yellow-400 text-xl mt-4">
                {"★".repeat(item.rating)}
              </div>

              <p className="text-gray-600 text-sm leading-6 mt-3">
                {item.text}
              </p>

            </div>
          ))}

        </div>
      </div>
    </>
  );
}

export default Traveller;