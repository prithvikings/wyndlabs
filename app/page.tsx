import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

const Page = () => {
  return (
    // Outer container: Full width, minimum screen height, flex layout
    <div className="w-full min-h-screen flex flex-col relative"> 
      
      <Navbar />

      {/* Main Content Wrapper: flex-grow forces lines to reach the bottom */}
      <div className="w-full flex-grow flex flex-col">
        {/* Centered container with left & right borders */}
        <div className="w-full max-w-7xl mx-auto border-x border-zinc-300 dark:border-zinc-700 flex-grow">
          <Hero />
        </div>
      </div>

      {/* Bottom Faded Effect */}
      {/* 
        - fixed bottom-0: Sticks it to the bottom of the viewport
        - bg-gradient-to-t: Fades upwards
        - from/via/to: Perfectly matches your light/dark mode background colors
        - pointer-events-none: Ensures you can still click buttons underneath the fade
        - z-50: Keeps the fade on top of the border lines
      */}
      <div className="fixed bottom-0 left-0 right-0 h-32 sm:h-48 bg-gradient-to-t from-zinc-50 via-zinc-50/80 to-transparent dark:from-zinc-900 dark:via-zinc-900/80 pointer-events-none z-50"></div>

    </div>
  );
};

export default Page;