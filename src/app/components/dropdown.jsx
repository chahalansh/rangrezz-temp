'use client';

import React, { useState } from 'react';
import { ChevronDownIcon } from '@heroicons/react/solid';

const Dropdown = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => {
    setIsOpen((prev) => !prev);
  };

  const handleOptionClick = (option) => {
    console.log(`You clicked ${option}`);
    setIsOpen(false); // Close the dropdown after selecting an option
  };

  return (
    <div className="relative inline-block text-left py-1">
    <div>
      <button
        onClick={toggleDropdown}
        className="bg-yellow-400 px-4 rounded-lg text-black hover:bg-yellow-500 flex items-center -mt-1"
      >
        <span>Download</span>
        <ChevronDownIcon className="w-4 h-4 ml-2" /> {/* Add margin-left for spacing */}
      </button>
    </div>


      {isOpen && (
        <div className="absolute right-0 z-10 mt-2 w-48 rounded-md shadow-lg bg-yellow-400 ring-1 ring-black ring-opacity-5">
          <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="Download">
            <a
              href="https://drive.google.com/file/d/1W7FzqSqu2-3P6XFZugVKQ11lpcpYHny0/view?usp=sharing" // Replace with your actual URL
              onClick={() => handleOptionClick('RuleBook')}
              className="block px-4 py-2 text-sm text-black hover:bg-yellow-100 opacity-100 font-bold"
              target='_blank'              
            >
              Brochure
            </a>
            <a
              href="https://drive.google.com/file/d/18zU7EgUT0szr90Ax0E1ysUNBaj7O17VV/view?usp=sharing" 
              onClick={() => handleOptionClick('Brochure')}
              className="block px-4 py-2 text-sm text-black hover:bg-yellow-100 font-bold"
              target='_blank'
            >
              RuleBook
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dropdown;
