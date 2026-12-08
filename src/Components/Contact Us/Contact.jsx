import { useState } from "react";

const inputClass =
  "mt-1 w-full border border-slate-300 bg-white px-3 py-2 font-normal outline-none focus:border-blue-600";

function Contact() {
  const [message, setMessage] = useState("");

  // TODO: yahan apni backend API / email service lagao
  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("Message bhejna abhi juda nahi hai.");
  };

  return (
    <div className="w-full bg-blue-50">
      <div className="flex flex-col items-center px-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-blue-900 lg:text-5xl">Get in touch</h1>
        <p className="mt-2 text-gray-500">
          Need help planning a trip
          <span className="hidden sm:inline"> or following up on an enquiry?</span>
        </p>
      </div>

      <div className="px-4 pb-10">
        <div className="mx-auto grid max-w-6xl grid-cols-1 bg-white shadow-sm md:grid-cols-[8fr_5fr]">
          <div className="p-6 md:p-8">
            <h2 className="text-2xl font-bold text-blue-950">Send us a message</h2>

            <form onSubmit={handleSubmit} className="mt-4 grid grid-cols-1 gap-4 text-sm font-semibold sm:grid-cols-2">
              <label>
                Full name
                <input type="text" name="name"  required className={inputClass} />
              </label>
              <label>
                Email address
                <input type="email" name="email"  required className={inputClass} />
              </label>
              <label>
                Phone (optional)
                <input type="tel" name="phone" className={inputClass} />
              </label>
              <label>
                Subject
                <input type="text" name="subject"  required className={inputClass} />
              </label>
              <label className="sm:col-span-2">
                Message
                <textarea name="message" rows="5"  required className={inputClass} />
              </label>

              <button type="submit" className="justify-self-center bg-blue-700 px-8 py-3 text-white hover:bg-blue-800 sm:col-span-2">
                Send Message
              </button>
            </form>

   
          </div>

          <div className="bg-blue-950 p-6 text-slate-200 md:py-[100px] ">
            <h2 className="text-2xl font-bold text-white">Contact information</h2>

            <h3 className="mt-5 font-bold text-sky-400">Call us</h3>
            <a href="tel:+911234567890" className="text-white">+91 1234567890</a>

            <h3 className="mt-5 font-bold text-sky-400">Email us</h3>
            <a href="mailto:wilderway@yopmail.com" className="break-all text-white">
              wilderway@yopmail.com
            </a>
            <p className="mt-6 text-sm text-slate-300">For trip questions and enquiry follow-ups</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;