import React from "react";

const StickyTopBar = () => {
  return (
    <div className="sticky top-0 z-50 w-full bg-black text-white py-2 px-4">
      <div className="container mx-auto">
        <div className="flex flex-col items-center justify-center text-sm font-medium gap-1">
          <span className="text-center">Free AI for HR workshops—Sundays 10:00 IST.</span>
          <div className="flex items-center gap-1">
            <span>Join →</span>
            <a 
              href="https://lisaapp.in/events/ai-for-hr-workshops" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white hover:text-gray-300 underline font-semibold"
            >
              AI FOR HR
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StickyTopBar;
