import Image from "next/image";
import React from "react";

const Navbar = () => {
  return (
    // Outer div: Full width with a bottom border (the horizontal line)
    <div className="w-full border-b border-zinc-300 dark:border-zinc-700">
      
      {/* Inner div: Centered, max-w-7xl, with left and right borders */}
      <div className="w-full max-w-7xl mx-auto border-x border-zinc-300 dark:border-zinc-700 flex justify-between items-center px-10 py-4">
        
        <div className="logo flex items-center">
          <Image 
            src="https://www.wyndlabs.ai/images/logos/wynd-dark-logo.png" 
            alt="Wynd Labs Logo" 
            // Give Next.js a general canvas size
            width={160} 
            height={40} 
            // Use Tailwind to lock the height and auto-scale the width perfectly
            className="h-8 w-auto object-contain" 
            // Priority tells Next.js to load this immediately
            priority 
          />
        </div>
        
        <div className="menu flex items-center justify-between gap-10">
         <div className="btn flex items-center justify-center gap-3">
            
  {/* Modernized Secondary Button: Contact Us */}
  <button className="flex items-center justify-center text-center font-poppins font-medium px-5 py-2.5 rounded-xl bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 text-sm transition-all duration-200 cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-700 shadow-[inset_0_2px_4px_0_#ffffff,inset_0_-3px_0_0_#e4e4e7,0_4px_10px_-2px_rgba(0,0,0,0.08)] dark:shadow-[inset_0_2px_4px_0_#52525b,inset_0_-3px_0_0_#000000,0_4px_10px_-2px_rgba(0,0,0,0.5)]">
    Contact Us
  </button>

  {/* Primary Button: Get a Demo */}
  <button className="flex items-center font-poppins font-medium gap-x-2.5 px-5 py-2.5 rounded-xl bg-sky-500 text-white text-sm transition-all duration-200 cursor-pointer hover:bg-sky-600 shadow-[inset_0_2px_4px_0_#93c5fd,inset_0_-3px_0_0_#1e3a8a,0_4px_10px_-2px_rgba(0,0,0,0.3)]">
    <span className="leading-tight">Get a Demo</span>
  </button>
            
</div>
        </div>

      </div>
    </div>
  );
};

export default Navbar;