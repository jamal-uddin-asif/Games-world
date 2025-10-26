import React from "react";
import { Bell, Settings } from 'lucide-react';

const SearchBar = () => {
  return (
    <div className="bg-[#5E3756]  flex flex-col-reverse md:flex-row gap-2.5 items-center justify-between p-2 rounded-2xl">
      {/* left side  */}
      <div className="input bg-white/10 rounded-2xl" >
          <svg
            className="h-[1em] opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input type="search" className="grow " placeholder="Search" />
          <kbd className="kbd kbd-sm bg-white/30">⌘</kbd>
          <kbd className="kbd kbd-sm bg-white/30">K</kbd>
     
      </div>

      {/* right side  */}

      <div className="flex items-center gap-4 ">
        <div><Bell></Bell></div>
        <div className="flex text-white/70 items-center bg-white/20 rounded-2xl gap-1 text-sm">
            <img className="w-8" src="https://img.icons8.com/ios-filled/50/user.png" alt="" />
            <div>
                <h3>Asif zehen</h3>
                <p>useremail@.com</p>
            </div>

        </div>
        <div className="bg-white/20 p-2 rounded-full"><Settings></Settings></div>
      </div>
    </div>
  );
};

export default SearchBar;
