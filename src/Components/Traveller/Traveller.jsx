import { useEffect, useRef } from "react";

const reviews = [
  {
    id: 1,
    initials: "AM",
    photo: "", // example: "/images/aanya.jpg"
    name: "Aanya M.",
    trip: "Kashmir group trip",
    rating: 5,
    text: "The lake stay was my favorite part. We had time to explore on our own, and the group dinners made it easy to get to know everyone.",
  },
  {
    id: 2,
    initials: "RS",
    photo: "",
    name: "Rohan S.",
    trip: "Kasol, Kullu & Manali",
    rating: 5,
    text: "I came on my own and felt at ease with the group by the first evening. The trip leader kept us updated when the weather changed our plans.",
  },
  {
    id: 3,
    initials: "NK",
    photo: "",
    name: "Neha K.",
    trip: "Jaipur city break",
    rating: 5,
    text: "We saw the palaces and markets without rushing from stop to stop. The extra time for chai and shopping made the weekend for me.",
  },
  {
    id: 4,
    initials: "VP",
    photo: "",
    name: "Vikram P.",
    trip: "Kedarnath group trip",
    rating: 5,
    text: "The mountain views were stunning. Our group walked at an easy pace, the stays were clean and simple, and the evenings were full of stories.",
  },
];

const arrows = [
  { dir: "left", pos: "-left-4", d: "M15 18l-6-6 6-6", label: "Previous reviews" },
  { dir: "right", pos: "-right-4", d: "M9 18l6-6-6-6", label: "Next reviews" },
];

function Traveller() {
  const sliderRef = useRef(null);

  const slide = (direction) => {
    const slider = sliderRef.current;
    if (!slider) return;

    const maxScroll = slider.scrollWidth - slider.clientWidth;
    const gap = parseFloat(getComputedStyle(slider).columnGap) || 0;
    // ek baar mein poora page slide hoga
    const step = slider.clientWidth + gap;

    let left;
    if (direction === "right") {
      left =
        slider.scrollLeft >= maxScroll - 5
          ? 0
          : Math.min(slider.scrollLeft + step, maxScroll);
    } else {
      left =
        slider.scrollLeft <= 5
          ? maxScroll
          : Math.max(slider.scrollLeft - step, 0);
    }

    slider.scrollTo({ left, behavior: "smooth" });
  };

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => slide("right"), 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full bg-[#f0f7ff] px-5 lg:px-10 py-15">
      {/* Heading */}
      <h2 className="text-2xl sm:text-4xl font-bold text-[#0b2a52] text-center">
        What travellers say
      </h2>
      <p className="mt-1 text-sm sm:text-base text-[#61738b] text-center">
        Sample reviews for the design preview
      </p>

      {/* Slider */}
      <div className="relative mt-5 w-full lg:w-[85vw] mx-auto">
        <div ref={sliderRef} className="flex gap-5 overflow-hidden pb-1">
          {reviews.map((item) => (
            <article
              key={item.id}
              className="shrink-0 w-full md:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)] flex md:flex-row flex-col overflow-hidden bg-white border border-[#e3eefa] rounded-sm shadow-sm"
            >
              {/* Left Section: Photo, Name, Title, Rating */}
              <div className="md:w-40 w-full shrink-0 flex flex-col items-center justify-center text-center px-2 py-4 bg-[#f8fbff] border-r border-[#e3eefa]">
                {item.photo ? (
                  <img
                    src={item.photo}
                    alt={item.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-[#dbeeff] text-[#0f4c8a] text-base font-bold flex items-center justify-center">
                    {item.initials}
                  </div>
                )}
                <h3 className="mt-2 text-md font-bold text-[#0b2a52] leading-tight">
                  {item.name}
                </h3>
                <p className="mt-1 text-sm text-[#61738b]">{item.trip}</p>
                <div
                  className="mt-2 text-base text-[#a85f0a]"
                  aria-label={`${item.rating} out of 5 stars`}
                >
                  {"★".repeat(item.rating)}
                </div>
              </div>

              {/* Right Section: Para */}
              <div className="flex-1 min-w-0 flex items-center px-8 py-2">
                <p className="text-sm leading-5 text-[#294665] text-center md:text-start">{item.text}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Arrow buttons */}
        {arrows.map((btn) => (
          <button
            key={btn.dir}
            type="button"
            onClick={() => slide(btn.dir)}
            aria-label={btn.label}
            className={`absolute ${btn.pos} top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white border border-[#cfe3f7] text-[#0f4c8a] flex items-center justify-center shadow-sm hover:bg-[#dbeeff] transition cursor-pointer`}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path d={btn.d} />
            </svg>
          </button>
        ))}
      </div>
    </section>
  );
}

export default Traveller;