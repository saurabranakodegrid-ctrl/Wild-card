import { useState } from "react";
import { Link } from "react-router-dom";
import ataltunnel from "./Atal-tunnel-1.webp";
import bhrigu from "./Bhringu.webp";
import birbilling from "./Billing.jpg";
import hampta from "./HAmpta.webp";
import image from "./Bagpacker.jpg";
import image6 from "./LADAKHH.avif"
import image2png from "./kullumanali.png";
import image2webp from "./image2.webp";
import image4 from "./prashar.jpg";
import kareri from "./kareri.webp";
import kasol from "./Kasol.webp";
import khardungla from "./Khardungla2.jpg";
import lahaul from "./Lahaul.avif";
import lehladakh1 from "./Lehladakh.avif";
import lehladakh2 from "./LehLadakh.avif";
import sarpass from "./Sarpasstrek.webp";
import spiti from "./spiti.webp";
import triund from "./triund.avif";
import zanskar from "./zansker.webp";
import bagpa from "./bagpa.jpg"
import image2web from "./himalya.jpg"
import imag from "./20.jpg"

const HP = "Himachal Pradesh, India";
const LADAKH = "Ladakh, India";

export const treks = [
  {
    id: 1,
    image: ataltunnel,
    title: "Atal Tunnel & Sissu Trip ",
    location: HP,
    duration: "3 Days / 2 Nights",
    price: 3999,
  },
  {
    id: 2,
    image: bhrigu,
    title: "Bhrigu Lake Trek ",
    location: HP,
    duration: "4 Days / 3 Nights",
    price: 4999,
  },
  {
    id: 3,
    image: birbilling,
    title: "Bir Billing Paragliding Trip",
    location: HP,
    duration: "3 Days / 2 Nights",
    price: 4499,
  },
  {
    id: 4,
    image: hampta,
    title: "Hampta Pass Trek ",
    location: HP,
    duration: "5 Days / 4 Nights",
    price: 5500,
  },
  {
    id: 5,
    image: image,
    title: "Himachal Backpacking Trip",
    location: HP,
    duration: "6 Days / 5 Nights",
    price: 8999,
  },
  {
    id: 6,
    image: image6,
    title: "Ladakh Monastery Circuit",
    location: LADAKH,
    duration: "6 Days / 5 Nights",
    price: 13999,
  },
  {
    id: 7,
    image: image2web,
    title: "Himalayan Escape",
    location: HP,
    duration: "5 Days / 4 Nights",
    price: 7999,
  },
  {
    id: 8,
    image: image4,
    title: "Prashar lake trek",
    location: HP,
    duration: "4 Days / 3 Nights",
    price: 6499,
  },
  {
    id: 9,
    image: kareri,
    title: "Kareri Lake Trek",
    location: HP,
    duration: "3 Days / 2 Nights",
    price: 3499,
  },
  {
    id: 10,
    image: kasol,
    title: "Kasol & Tosh Trip",
    location: HP,
    duration: "4 Days / 3 Nights",
    price: 4299,
  },
  {
    id: 11,
    image: khardungla,
    title: "Khardung La Bike Trip",
    location: LADAKH,
    duration: "7 Days / 6 Nights",
    price: 15999,
  },
  {
    id: 12,
    image: lahaul,
    title: "Lahaul Valley Trip",
    location: HP,
    duration: "5 Days / 4 Nights",
    price: 7499,
  },
  {
    id: 13,
    image: lehladakh1,
    title: "Leh Ladakh Trip ",
    location: LADAKH,
    duration: "8 Days / 7 Nights",
    price: 17999,
  },
  {
    id: 14,
    image: lehladakh2,
    title: "Leh Ladakh Premium Trip",
    location: LADAKH,
    duration: "9 Days / 8 Nights",
    price: 21999,
  },
  {
    id: 15,
    image: sarpass,
    title: "Sar Pass Trek ",
    location: HP,
    duration: "5 Days / 4 Nights",
    price: 5999,
  },
  {
    id: 16,
    image: spiti,
    title: "Spiti Valley Trip",
    location: HP,
    duration: "7 Days / 6 Nights",
    price: 12999,
  },
  {
    id: 17,
    image: triund,
    title: "Triund Trek",
    location: HP,
    duration: "2 Days / 1 Night",
    price: 2499,
  },
  {
    id: 18,
    image: zanskar,
    title: "Zanskar Valley Trip",
    location: LADAKH,
    duration: "8 Days / 7 Nights",
    price: 16999,
  },
  {
    id: 19,
    image: bagpa,
    title: "Himachal Backpacking Trip",
    location: HP,
    duration: "6 Days / 5 Nights",
    price: 8999,
  },
  {
    id: 20,
    image: imag,
    title: "Ladakh Monastery Circuit",
    location: LADAKH,
    duration: "6 Days / 5 Nights",
    price: 13999,
  },
];

const getInitial = () => (window.innerWidth < 640 ? 4 : 12);

function Navtrips() {
  const [visible, setvisible] = useState(getInitial);

  const showMore = () => setvisible((prev) => prev + 8);
  const less = () => setvisible(getInitial());

  return (
    <div className="w-full overflow-x-hidden">
      {/* Banner */}
      <div className="relative">
        <img
          src={image2png}
          alt="Group Trips"
          className="w-full aspect-[2/1] sm:aspect-[3/1] lg:h-[600px] object-cover object-[center_25%]"
        />
        <div className="absolute bottom-[4%]  flex items-start lg:px-[150px] flex-col justify-center px-4 text-center">
          <h1 className="text-white text-2xl sm:text-3xl md:text-6xl font-bold drop-shadow-lg">
            Group Trips
          </h1>
          <p className="text-[15px] text-white gap-2.5 [word-spacing:3px]   md:text-xl">
            Travel with like-minded people and explore the mountains, one trip
            at a time.
          </p>
        </div>
      </div>

      {/* Cards */}
      <div className="max-w-[1300px] mx-auto px-4 py-6 sm:py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {treks.slice(0, visible).map((t) => (
          <div
            key={t.id}
            className="overflow-hidden rounded-lg bg-white shadow-xl group"
          >
            <div className="overflow-hidden">
              <img
                src={t.image}
                alt={t.title}
                className="w-full aspect-[8/5] object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-wrap justify-between gap-3 p-3">
              <div className="min-w-0">
                <h2 className="text-lg font-bold text-black">{t.title}</h2>

                <p className="mt-2 flex items-center gap-2 text-sm">
                  <svg
                    className="h-5 w-5 shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {t.location}
                </p>

                <p className="mt-2 flex items-center gap-2 text-sm">
                  <svg
                    className="h-5 w-5 shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                  {t.duration}
                </p>
              </div>

              <div className="flex w-full items-center justify-between gap-3">
                <p className="text-lg font-bold">
                  ₹{t.price.toLocaleString("en-IN")}
                </p>
                <Link
                  to={`/explore/g-${t.id}`}
                  className="bg-blue-800 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-900"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

   
      <div className="flex items-center justify-center mb-4">
        <button
          type="button"
          onClick={visible < treks.length ? showMore : less}
          className="bg-blue-900 text-white text-xl px-6 py-2"
        >
          {visible < treks.length ? "Show More..." : "Show Less"}
        </button>
      </div>
    </div>
  );
}

export default Navtrips;
