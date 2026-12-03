import Destination from "../Destination/Destination";

function Iconns() {
  const items = [
    {
      title: "Good Company",
      description:
        "Share a meal, swap stories, and get to know people as you explore.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="#1764ad" stroke="#1764ad" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" />
        </svg>
      ),
    },
    {
      title: "Solo-friendly trips",
      description:
        "Book on your own and join a group of travelers heading the same way.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#1764ad" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="9" cy="8" r="4" />
          <path d="M17 11a4 4 0 1 0-1-7.9" />
          <path d="M3 21v-2a6 6 0 0 1 12 0v2z" />
          <path d="M17 15a5 5 0 0 1 4 5v1h-4" />
        </svg>
      ),
    },
    {
      title: "Support along the way",
      description:
        "Your trip leader helps coordinate the day and is there for questions.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#1764ad" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
    },
  ];

  return (
    <section className="w-full bg-[#f0f7ff] py-20 ">
      <div className="max-w-5xl mx-auto grid grid-cols-1  gap-12">
        {items.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center text-center"
          >
            {item.icon}

            <h2 className="text-2xl font-medium text-[#294665] mt-4 mb-4">
              {item.title}
            </h2>

            <p className="text-lg leading-8 text-[#61738b] max-w-sm">
              {item.description}
            </p>
          </div>
        ))}
      </div>
      <Destination/>
    </section>
  );
}

export default Iconns;
