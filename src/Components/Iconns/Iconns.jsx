// import Destination from "../Destination/Destination";

// function Iconns() {
//   const items = [
//     {
//       title: "Good company",
//       description:
//         "Share a meal, swap stories, and get to know people as you explore.",
//       icon: (
//         <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
//           <path d="M12 20.5 4.2 12.9C2 10.7 2 7.2 4.1 5.2c2.1-2 5.4-1.8 7.3.4l.6.7.6-.7c1.9-2.2 5.2-2.4 7.3-.4 2.1 2 2.1 5.5-.1 7.7L12 20.5z" />
//         </svg>
//       ),
//     },
//     {
//       title: "Solo-friendly trips",
//       description:
//         "Book on your own and join a group of travelers heading the same way.",
//       icon: (
//         <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
//           <circle cx="12" cy="7.5" r="4.5" />
//           <path d="M3.5 21v-1.5c0-3.6 3.8-6 8.5-6s8.5 2.4 8.5 6V21h-17z" />
//         </svg>
//       ),
//     },
//     {
//       title: "Support along the way",
//       description:
//         "Your trip leader helps coordinate the day and is there for questions.",
//       icon: (
//         <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
//           <path d="M12 2 4 5v6c0 5.2 3.4 9.4 8 11 4.6-1.6 8-5.8 8-11V5l-8-3z" />
//           <path
//             d="m8.5 12 2.5 2.5 4.5-4.8"
//             fill="none"
//             stroke="#fff"
//             strokeWidth="2"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//           />
//         </svg>
//       ),
//     },
//   ];

//   return (
//     <>
//       <section className="w-full bg-[#f0f7ff] py-12 lg:py-20">
//         <div className="w-full max-w-5xl lg:max-w-none mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 px-4 lg:px-10">
//           {items.map((item) => (
//             <div
//               key={item.title}
//               className="w-full min-w-0 h-full flex flex-col items-center text-center p-6"
//             >
//               <div className="w-16 h-16 rounded-full bg-[#dbeeff] text-[#0f4c8a] flex items-center justify-center">
//                 {item.icon}
//               </div>

//               <h2 className="text-2xl font-medium text-[#294665] mt-4 mb-4">
//                 {item.title}
//               </h2>

//               <p className="text-lg leading-8 text-[#61738b] max-w-sm">
//                 {item.description}
//               </p>
//             </div>
//           ))}
//         </div>
//       </section>

//       <Destination />
//     </>
//   );
// }

// export default Iconns;