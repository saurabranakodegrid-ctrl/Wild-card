import React from 'react'
import ataltunnel from "./ataltunnel.avif";
import bhrigu from "./BhringuLake.webp";
import birbilling from "./birbilling.avif";
import hampta from "./HamptaPass.avif";
import image from "./Image.avif";
import image2png from "./Image2.png";
import image2webp from "./image2.webp";
import image4 from "./image4.avif";
import kareri from "./kareri.avif";
import kasol from "./Kasol.webp";
import khardungla from "./Khardungla.avif";
import lahaul from "./Lahaul.avif";
import lehladakh1 from "./Lehladakh.avif";
import lehladakh2 from "./LehLadakh.avif";
import sarpass from "./Sarpasstrek.webp";
import spiti from "./spiti.webp";
import triund from "./triund.avif";
import zanskar from "./zansker.webp";

const treks = [
  { id: 1, image: ataltunnel, title: "Atal Tunnel & Sissu Trip (Ex-Manali)", duration: "3 Days / 2 Nights", price: "3999", oldPrice: "5200" },
  { id: 2, image: bhrigu, title: "Bhrigu Lake Trek (Ex-Manali)", duration: "4 Days / 3 Nights", price: "4999", oldPrice: "6500" },
  { id: 3, image: birbilling, title: "Bir Billing Paragliding Trip", duration: "3 Days / 2 Nights", price: "4499", oldPrice: "5800" },
  { id: 4, image: hampta, title: "Hampta Pass Trek (Ex-Manali)", duration: "5 Days / 4 Nights", price: "5500", oldPrice: "7500" },
  { id: 5, image: image, title: "Himachal Backpacking Trip", duration: "6 Days / 5 Nights", price: "8999", oldPrice: "11000" },
  { id: 6, image: image2png, title: "Ladakh Monastery Circuit", duration: "6 Days / 5 Nights", price: "13999", oldPrice: "16500" },
  { id: 7, image: image2webp, title: "Himalayan Escape", duration: "5 Days / 4 Nights", price: "7999", oldPrice: "9999" },
  { id: 8, image: image4, title: "Mountain Retreat Trip", duration: "4 Days / 3 Nights", price: "6499", oldPrice: "8200" },
  { id: 9, image: kareri, title: "Kareri Lake Trek (Ex-Dharamshala)", duration: "3 Days / 2 Nights", price: "3499", oldPrice: "4500" },
  { id: 10, image: kasol, title: "Kasol & Tosh Trip", duration: "4 Days / 3 Nights", price: "4299", oldPrice: "5600" },
  { id: 11, image: khardungla, title: "Khardung La Bike Trip", duration: "7 Days / 6 Nights", price: "15999", oldPrice: "18999" },
  { id: 12, image: lahaul, title: "Lahaul Valley Trip", duration: "5 Days / 4 Nights", price: "7499", oldPrice: "9500" },
  { id: 13, image: lehladakh1, title: "Leh Ladakh Trip (Ex-Delhi)", duration: "8 Days / 7 Nights", price: "17999", oldPrice: "21000" },
  { id: 14, image: lehladakh2, title: "Leh Ladakh Premium Trip", duration: "9 Days / 8 Nights", price: "21999", oldPrice: "25000" },
  { id: 15, image: sarpass, title: "Sar Pass Trek (Ex-Kasol)", duration: "5 Days / 4 Nights", price: "5999", oldPrice: "7999" },
  { id: 16, image: spiti, title: "Spiti Valley Trip", duration: "7 Days / 6 Nights", price: "12999", oldPrice: "15999" },
  { id: 17, image: triund, title: "Triund Trek (Ex-Dharamshala)", duration: "2 Days / 1 Night", price: "2499", oldPrice: "3200" },
  { id: 18, image: zanskar, title: "Zanskar Valley Trip", duration: "8 Days / 7 Nights", price: "16999", oldPrice: "20000" },
  { id: 19, image: image, title: "Himachal Backpacking Trip", duration: "6 Days / 5 Nights", price: "8999", oldPrice: "11000" },
  { id: 20, image: image2png, title: "Ladakh Monastery Circuit", duration: "6 Days / 5 Nights", price: "13999", oldPrice: "16500" },
  { id: 21, image: image2webp, title: "Himalayan Escape", duration: "5 Days / 4 Nights", price: "7999", oldPrice: "9999" },
];

function Navtrips() {
  return (
    <div className="w-full overflow-x-hidden">
      {/* Banner */}
      <div className="relative">
        <img
          src={image2png}
          alt="Custom Trips"
          className="w-full h-[160px] sm:h-[240px] md:h-[300px] lg:h-[380px] object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center px-4 text-center">
          <h1 className="text-white text-2xl sm:text-3xl md:text-5xl font-bold drop-shadow-lg">
            Custom Trips
          </h1>
        </div>
      </div>

      {/* Cards */}
      <div className="max-w-[1300px] mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-8">
        {treks.map((t) => (
          <div
            key={t.id}
            className="relative w-full h-[360px] sm:h-[400px] lg:h-[440px] xl:h-[480px] overflow-hidden rounded-md cursor-pointer group"
          >
            <img
              src={t.image}
              alt={t.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            <span className="absolute top-0 left-0 bg-blue-600 text-white text-xs sm:text-sm px-2.5 sm:px-3 py-1.5 sm:py-2">
              {t.duration}
            </span>

            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black via-black/90 to-transparent pt-14 sm:pt-16 pb-3 sm:pb-4 px-3 sm:px-4 text-white">
              <h2 className="text-base sm:text-lg leading-snug line-clamp-2">{t.title}</h2>
              <p className="text-xs sm:text-sm mt-2 sm:mt-3">Starting:</p>
              <p className="flex items-baseline flex-wrap gap-x-3">
                <span className="text-2xl sm:text-3xl font-bold text-sky-400">₹{t.price}</span>
                <span className="text-sm sm:text-base line-through text-gray-300">₹{t.oldPrice}</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Navtrips