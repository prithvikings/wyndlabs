import React from 'react';

const Hero = () => {
  return (
    <div className="flex flex-col items-center justify-center pt-28 pb-20 text-center px-4">
      
      {/* Eyebrow badge */}
      <p className="text-xs font-bold tracking-widest uppercase mb-4 bg-yellow-200 px-3 py-1.5 rounded-full text-yellow-800 shadow-sm">
        Built for AI Labs & Data Infrastructure Teams
      </p>
      
      {/* Main Heading */}
      <h1 className="text-6xl font-bricolage font-semibold leading-[1.3] text-zinc-900 dark:text-white">
        Public Web Data
        <br />
        <span className="bg-sky-100 dark:bg-sky-900/30 dark:text-sky-300 px-2 pb-1 rounded-md">Infrastructure for AI</span>
      </h1>

      {/* Button Group */}
      <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
        
        {/* Primary Button: Get API Access */}
        <button className="group cursor-pointer font-poppins font-medium flex items-center gap-x-2 px-6 py-2.5 rounded-xl bg-sky-500 text-white text-base transition-all duration-200 hover:bg-sky-600 shadow-[inset_0_2px_4px_0_#93c5fd,inset_0_-3px_0_0_#1e3a8a,0_4px_10px_-2px_rgba(0,0,0,0.3)] w-full sm:w-auto justify-center">
          <span>Get API Access</span>
          <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
          </svg>
        </button>

        {/* Secondary Button: Talk to Sales */}
        <button className="flex items-center font-poppins font-medium gap-x-2 px-6 py-2.5 rounded-xl cursor-pointer bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 text-base transition-all duration-200 hover:bg-zinc-50 dark:hover:bg-zinc-700 shadow-[inset_0_2px_4px_0_#ffffff,inset_0_-3px_0_0_#e4e4e7,0_4px_10px_-2px_rgba(0,0,0,0.08)] dark:shadow-[inset_0_2px_4px_0_#52525b,inset_0_-3px_0_0_#000000,0_4px_10px_-2px_rgba(0,0,0,0.5)] w-full sm:w-auto justify-center">
          <svg className="w-4 h-4 text-zinc-400 dark:text-zinc-500" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
          </svg>
          <span>Talk to Sales</span>
        </button>

      </div>

      {/* Book a Call Section */}
      <div className="mt-10 group cursor-pointer flex items-center justify-center gap-3">
        
        {/* Overlapping Avatars */}
        <div className="flex items-center">
          {/* Using pravatar for reliable placeholders. The borders match your page background to create the cutout effect */}
          <img src="https://i.pravatar.cc/100?img=11" alt="Team member 1" className="w-10 h-10 rounded-full border-[3px] border-zinc-50 dark:border-zinc-900 object-cover z-30 relative" />
          <img src="https://i.pravatar.cc/100?img=47" alt="Team member 2" className="w-10 h-10 rounded-full border-[3px] border-zinc-50 dark:border-zinc-900 object-cover -ml-3 z-20 relative" />
          <img src="https://i.pravatar.cc/100?img=12" alt="Team member 3" className="w-10 h-10 rounded-full border-[3px] border-zinc-50 dark:border-zinc-900 object-cover -ml-3 z-10 relative" />
        </div>

        {/* Text and Arrow */}
        <div className="flex items-center gap-2 text-zinc-700 dark:text-blue-400 font-medium text-sm">
          <span>Book a call with our team</span>
          <svg className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
          </svg>
        </div>

      </div>

    </div>
  );
};

export default Hero;