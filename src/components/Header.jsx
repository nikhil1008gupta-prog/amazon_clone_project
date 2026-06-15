import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="flex items-center bg-amazon_blue p-1 flex-grow py-2 px-4 sticky top-0 z-50">
      
      <Link to="/">
        <div className="mt-2 flex items-center flex-grow sm:flex-grow-0 cursor-pointer">
          <img 
            src="http://pngimg.com/uploads/amazon/amazon_PNG11.png" 
            width={110} 
            height={40} 
            className="object-contain mr-4"
            alt="Amazon Logo"
          />
        </div>
      </Link>

      {/* Search */}
      <div className="hidden sm:flex items-center h-10 rounded-md flex-grow cursor-pointer bg-yellow-400 hover:bg-yellow-500">
        <input 
          type="text" 
          className="p-2 h-full w-6 flex-grow flex-shrink rounded-l-md focus:outline-none px-4" 
        />
        <div className="p-3 font-bold">🔍</div>
      </div>

      {/* Right side links */}
      <div className="text-white flex items-center text-xs space-x-6 mx-6 whitespace-nowrap">
        <div className="cursor-pointer hover:underline">
          <p>Hello, Sign in</p>
          <p className="font-extrabold md:text-sm">Account & Lists</p>
        </div>
        <div className="cursor-pointer hover:underline">
          <p>Returns</p>
          <p className="font-extrabold md:text-sm">& Orders</p>
        </div>
        <div className="relative cursor-pointer flex items-center hover:underline">
          <span className="absolute top-0 right-0 md:right-7 h-4 w-4 bg-yellow-400 text-center rounded-full text-black font-bold">
            0
          </span>
          <p className="font-extrabold md:text-sm hidden md:inline mt-2">🛒 Cart</p>
        </div>
      </div>
    </header>
  );
}

export default Header;