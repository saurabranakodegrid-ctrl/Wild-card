import banner from "./udaipur.jpg"; // apni Udaipur wali image ka naam yahan likho

const steps = [
  { title: "Share your plans", text: "Tell us where you want to go, your dates, group size, and budget." },
  { title: "Review your itinerary", text: "We put together a suggested route, stays, and activities based on your preferences." },
  { title: "Confirm the details", text: "Review the quote, inclusions, and booking terms before you confirm." },
];

const fields = [
  { name: "fullName", label: "Full name", placeholder: "Your full name", required: true },
  { name: "mobile", label: "Mobile number", placeholder: "Your mobile number", type: "tel", required: true },
  { name: "email", label: "Email address", placeholder: "you@example.com", type: "email", required: true },
  { name: "destination", label: "Destination", placeholder: "e.g. Udaipur", required: true },
  { name: "dates", label: "Travel dates", placeholder: "Dates or preferred month", required: true },
  { name: "travelers", label: "Number of travelers", placeholder: "Adults and children", required: true },
  { name: "budget", label: "Budget per person", placeholder: "e.g. INR 20,000" },
];

const inputClass =
  "mt-1 w-full border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-blue-600";

function CustomTrips() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    console.log(data); // TODO: yahan apni backend API / email service lagao
  };

  return (
    <div className="w-full bg-white text-slate-800">
      {/* Banner */}
      <div className="relative h-[220px] lg:h-[600px]">
        <img src={banner} alt="Customised Trips" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent">
        <div  className="mx-auto flex h-full w-full   flex-col justify-end px-6 py-4 text-white lg:pl-[200px] md:py-8">
          <h1 className="text-2xl font-bold  md:text-5xl">Customised Trips</h1>
          <p className="mt-2 text-xs md:text-base">Private trips across India, planned around your group.</p>
        </div>
        </div>
      </div>

      {/* Mobile: upar-neeche, Desktop: side by side */}
      <div className="mx-auto grid w-full max-w-[1300px] grid-cols-1 items-start  px-6 py-6 md:grid-cols-2 md:gap-16 md:px-26 md:py-10">
        <section>
          <h2 className="text-2xl font-bold text-blue-950 md:text-3xl">How it works</h2>
          <p className="mt-2 hidden text-sm text-slate-500 md:block">
            Choose a city break, a scenic getaway, or an outdoor trip.
          </p>
          <ol className="mt-4 space-y-5 md:mt-8">
            {steps.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 font-bold text-blue-700">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="mt-1 max-w-xs text-sm text-slate-500">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="bg-blue-50 p-4 md:p-6">
          <h2 className="text-2xl font-bold text-blue-950">Request a custom trip</h2>
          <p className="mt-2 text-sm text-slate-500">Tell us what you have in mind.</p>

          <form onSubmit={handleSubmit} className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {fields.map(({ label, type = "text", ...field }) => (
              <label key={field.name} className="text-sm font-semibold">
                {label} {field.required && "*"}
                <input type={type} className={inputClass} {...field} />
              </label>
            ))}

            <label className="text-sm font-semibold sm:col-span-2">
              Anything else?
              <textarea name="message" rows="3" placeholder="Pickup city, interests, or special requests" className={inputClass} />
            </label>

            <button type="submit" className="bg-blue-700 py-3 font-semibold text-white hover:bg-blue-800 sm:col-span-2">
              Send trip enquiry
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}

export default CustomTrips;