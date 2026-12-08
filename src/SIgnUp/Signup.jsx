import { useState } from "react";
import { Link } from "react-router-dom";
import photo from "../Components/Login/l.avif"


const inputClass =
  "mt-2 w-full border border-slate-300 bg-white px-3 py-3 text-sm font-normal outline-none focus:border-blue-600";

function Signup() {
  const [message, setMessage] = useState("");

  
 

  return (
    <>  
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-6 py-8 lg:grid-cols-[5fr_7fr]">
      <img
        src={photo}
        alt="Trekkers looking at snow mountains"
        className="hidden h-[610px] w-full object-cover lg:block"
      />

      <div className="mx-auto w-full max-w-md">
        <h1 className="text-3xl font-bold text-blue-950">Create your account</h1>
        <p className="mt-2 text-sm text-slate-500">Sign up to keep track of your trips.</p>

        <form className="mt-6 flex flex-col gap-4">
          <label className="text-sm font-bold text-blue-950">
            Full name
            <input type="text" name="name" autoComplete="name" placeholder="Your full name" required className={inputClass} />
          </label>

          <label className="text-sm font-bold text-blue-950">
            Email address
            <input type="email" name="email" autoComplete="email" placeholder="you@example.com" required className={inputClass} />
          </label>
             
             <label className="text-sm font-bold text-blue-950">
            Password
            <input type="password" name="email" autoComplete="email" placeholder="Password" required className={inputClass} />
          </label>
           <label className="text-sm font-bold text-blue-950">
            Confirm Password
            <input type="password" name="email" autoComplete="email" placeholder="Confirm your password" required className={inputClass} />
          </label>
          

          <button type="submit" className="bg-blue-700 py-3 font-bold text-white hover:bg-blue-800">
            Create account
          </button>
        </form>

        {message && <p className="mt-3 text-sm text-red-600">{message}</p>}

        <p className="mt-5 text-sm text-slate-500">
          Already have an account?
          <Link to="/login" className="ml-2 font-bold text-blue-700">
            Log in
          </Link>
        </p>
      </div>

    </div>
         <div className="flex items-center justify-between border-t-2 border-sky-400 bg-blue-950 px-4 py-4 text-white md:px-8">
  <h1 className="font-serif text-lg font-bold">Wilderway Travel</h1>
  <Link to="/contact" className="text-sm hover:text-sky-400">
    Contact Us
  </Link>
</div>
</>

  );
}

export default Signup;