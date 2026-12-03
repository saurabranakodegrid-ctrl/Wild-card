function Footer() {
  return (
    <div className="bg-blue-950 p-6">
      <div className="flex items-center gap-3">

        {/* Logo Icon */}
        <div className="w-11 h-11 rounded-full bg-sky-400 flex items-center justify-center">
          <svg
            width="30"
            height="30"
            viewBox="0 0 30 30"
            fill="none"
          >
            <path
              d="M3 23L12 8L17 16L21 11L28 23H3Z"
              fill="#172554"
            />
          </svg>
        </div>

        {/* Logo Text */}
        <div>
          <h2 className="text-white text-2xl font-bold font-serif">
            Wilderway
          </h2>

          <p className="text-white text-[9px] tracking-[3px]">
            TRAVEL
          </p>
        </div>
     
            <p> Group Trips and custom getaways</p>
      

      </div>
    </div>
  );
}

export default Footer;