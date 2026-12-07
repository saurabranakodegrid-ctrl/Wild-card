import React from 'react'

const iconProps = {
  xmlns: 'http://www.w3.org/2000/svg',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  className: 'w-5 h-5',
}

// City Breaks: building
const CityIcon = () => (
  <svg {...iconProps}>
    <path d="M4 21V9l8-6 8 6v12" />
    <path d="M9 21v-6h6v6" />
    <path d="M3 21h18" />
    <path d="M12 9v.01" />
  </svg>
)

// Scenic Getaways: mountains
const MountainIcon = () => (
  <svg {...iconProps}>
    <path d="M3 19l6-11 4 7 2-3 6 7H3z" />
    <path d="M9 8l2 3" />
  </svg>
)

// Outdoor Adventures: trail up a peak
const TrailIcon = () => (
  <svg {...iconProps}>
    <path d="M3 19l7-9 4 5 7-9" />
    <path d="M3 19h18" />
  </svg>
)

function Ways() {
  const ways = [
    {
      icon: <CityIcon />,
      h1: 'City Breaks',
      p: 'Spend a weekend exploring the palaces and markets of Jaipur and Udaipur.',
    },
    {
      icon: <MountainIcon />,
      h1: 'Scenic Getaways',
      p: 'Slow down by a lake in Kashmir or spend a few days in the valleys around Kasol and Kullu.',
    },
    {
      icon: <TrailIcon />,
      h1: 'Outdoor Adventures',
      p: 'Raft in Rishikesh, trek in the Himalayas, or go paragliding in Bir-Billing.',
    },
  ]

  return (
    <>
    <div className='bg-[#F0F7FF] flex flex-col items-center py-10 gap-8'>
      <h1 className='text-3xl lg:text-4xl font-bold text-[#0f2a4a]'>Ways to travel with us</h1>

      <div className='flex flex-col md:flex-row justify-center items-start lg:gap-70 gap-10 px-6'>
        {ways.map((way, index) => (
          <div
            key={index}
            className='flex flex-col justify-center  items-center gap-3 text-center max-w-[250px] md:max-w-[200px]'
          >
            <div className='w-10 h-10 rounded-full bg-[#DCEBFF] text-[#2F6FD6] flex items-center justify-center'>
              {way.icon}
            </div>
            <h2 className='text-xl font-semibold'>{way.h1}</h2>
            <p className='text-gray-600'>{way.p}</p>
          </div>
        ))}
      </div>
        
    </div>
    <div className="flex justify-center items-center  gap-4 py-10">
        <h1 className='font-bold hidden mr-[690px] sm:block text-blue-950 text-2xl'>
         Ready to  your next trip?
        </h1>
        <button className='bg-blue-900 font-bold text-white py-3 px-5 rounded'>Explore groups trips</button>
      </div>
      </>
  )
}

export default Ways