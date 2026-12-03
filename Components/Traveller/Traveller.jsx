import { useEffect, useRef } from "react";

const reviews = [
  {
    id: 1,
    initials: "AM",
    name: "Aanya M.",
    trip: "Kashmir group trip",
    rating: 5,
    text: "The lake stay was my favorite part.\nWe had time to explore on our own,\nand the group dinners made it easy\nto get to know everyone.",
  },
  {
    id: 2,
    initials: "RS",
    name: "Rohan S.",
    trip: "Kasol, Kullu & Manali",
    rating: 5,
    text: "I came on my own and felt at ease\nwith the group by the first evening.\nThe trip leader kept us updated\nwhen the weather changed our plans.",
  },
  {
    id: 3,
    initials: "NK",
    name: "Neha K.",
    trip: "Jaipur city break",
    rating: 5,
    text: "We saw the palaces and markets\nwithout rushing from stop to stop.\nThe extra time for chai and shopping\nmade the weekend for me.",
  },
  {
    id: 4,
    initials: "VP",
    name: "Vikram P.",
    trip: "Kedarnath group trip",
    rating: 5,
    text: "The mountain views were stunning.\nOur group walked at an easy pace,\nthe stays were clean and simple,\nand the evenings were full of stories.",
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
    // ek baar mein poora page: mobile pe 1 card, desktop pe 4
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
    <section className="w-full bg-[#f0f7ff] px-5 lg:px-28 py-8">
      {/* Heading */}
      <h2 className="text-2xl sm:text-4xl font-bold text-[#0b2a52] text-center">
        What travellers say
      </h2>
      <p className="mt-1 text-sm sm:text-base text-[#61738b] text-center">
        Sample reviews for the design preview
      </p>

      {/* Slider */}
      <div className="relative mt-5 w-full">
        <div ref={sliderRef} className="flex gap-5 overflow-hidden pb-1">
          {reviews.map((item) => (
            <article
              key={item.id}
              className="shrink-0 w-full lg:w-[calc((100%-3.75rem)/4)] bg-white border border-[#e3eefa] rounded-sm shadow-sm px-4 py-4"
            >
              {/* User */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 shrink-0 rounded-full bg-[#dbeeff] text-[#0f4c8a] text-xs font-bold flex items-center justify-center">
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-[#0b2a52] leading-tight">
                    {item.name}
                  </h3>
                  <p className="text-sm text-[#61738b]">{item.trip}</p>
                </div>
              </div>

              {/* Rating */}
              <div
                className="mt-2 text-xl text-[#a85f0a]"
                aria-label={`${item.rating} out of 5 stars`}
              >
                {"★".repeat(item.rating)}
              </div>

              {/* Review */}
              <p className="mt-2 xl:whitespace-pre-line text-[13px] leading-5 text-[#294665]">
                {item.text}
              </p>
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
            className={`absolute ${btn.pos} top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white border border-[#cfe3f7] text-[#0f4c8a] flex items-center justify-center shadow-sm hover:bg-[#dbeeff] transition`}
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