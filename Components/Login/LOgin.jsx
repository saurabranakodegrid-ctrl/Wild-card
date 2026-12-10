import { useState } from "react";
import { Link ,useNavigate} from "react-router-dom";

import photo from "./l.avif";


const inputClass =
  "mt-2 w-full border border-slate-300 bg-white px-3 py-3 text-sm font-normal outline-none focus:border-blue-600";

function Login() {
  const [message, setMessage] = useState("");
  const [email, setemail ] = useState("")
  const [password , setpassword] = useState("")


const navigate = useNavigate()



  return (
    <>
    <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-6 py-8 lg:grid-cols-[5fr_7fr]">
      <img
        src={photo}
        alt="Trekkers looking at snow mountains"
        className="hidden h-[610px] w-full object-cover lg:block"
      />

      <div className="mx-auto w-full max-w-md">
        <h1 className="text-3xl font-bold text-blue-950">Log in to Wilderway</h1>
        <p className="mt-2 text-sm text-slate-500">Log in to see your trips and bookings.</p>

        <form  className="mt-6 flex flex-col gap-4">
          <label className="text-sm font-bold text-blue-950">
            Email address
            <input type="email" name="email" value={email} onChange={(e)=>setemail(e.target.value)  } autoComplete="email" placeholder="you@example.com" required className={inputClass} />
          </label>

          {/* <PasswordInput label="Password" name="password" placeholder="Enter your password" autoComplete="current-password" /> */}
             <label className="text-sm font-bold text-blue-950">
            Password
            <input type="password" name="password" value={password} onChange={(e)=>setpassword(e.target.value)} autoComplete="current-password" placeholder="enter your password" required className={inputClass} />
          </label>


          <button
            type="button"
            onClick={() => setMessage("Password reset abhi juda nahi hai.")}
            className="self-end text-sm font-bold text-blue-700"
          >
            Forgot password?
          </button>

          <button type="submit" className="bg-blue-700 py-3 font-bold text-white hover:bg-blue-800">
            Log in
          </button>
        </form>

        {message && <p className="mt-3 text-sm text-red-600">{message}</p>}

        <p className="mt-5 text-sm text-slate-500">
          New to Wilderway?
          <Link to="/signup" className="ml-2 font-bold text-blue-700">
            Create an account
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

export default Login;   