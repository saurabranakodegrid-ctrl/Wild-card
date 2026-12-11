import Sidebar from './Sidebar'
import React from 'react'

function EyeIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500"
    >
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}
function Password() {
  return (
    
    <div className="bg-blue-50 px-8 sm:px-8 lg:px-16 xl:px-[150px] pb-10">

      <div className='lg:py-5 py-5 '>
        <h1 className='lg:text-4xl text-2xl font-bold text-blue-950'>Change Password</h1>
        <p className='text-gray-500'>Enter your current password to set a new one </p>
      </div>

      <div className='grid grid-cols-1 gap-7 lg:grid-cols-[256px_1fr]'>
        <Sidebar/>
        <div className='bg-white p-5 max-w-4xl'>
          <div className='flex flex-col items-start space-y-1'>
            <label className='font-bold text-blue-950'>Current password</label>
            <div className='relative w-full'>
              <input className='w-full p-2 pr-10 border border-gray-200' type="password" placeholder='Enter your current password' />
              <EyeIcon />
            </div>
            <p className='text-blue-800 font-bold'>Forgot your Password?</p>

            <label className='font-bold text-blue-950 mt-2'>New password</label>
            <div className='relative w-full'>
              <input className='w-full p-2 pr-10 border border-gray-200' type="password" placeholder='Enter a new password' />
              <EyeIcon />
            </div>
            <p className='text-gray-500'>Choose a password you do not use elsewhere</p>

            <label className='text-blue-950 font-bold mt-2'>Confirm new password</label>
            <div className='relative w-full'>
              <input className='w-full p-2 pr-10 border border-gray-200' type="password" placeholder='Re-enter your new password' />
              <EyeIcon />
            </div>
  <div className='py-2 flex justify-between w-full'>
          
              <button className='bg-[#1558b0] px-4 py-2 text-white font-bold'>Update profile</button>
              <p className='bg-[#1558b0] px-4 py-2 text-white font-bold'>cancel</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}

export default Password