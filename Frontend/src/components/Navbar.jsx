import React from 'react'
import { Copy, Sun, Moon } from 'lucide-react';

const Navbar = ({ isDarkMode, toggleTheme }) => {
  return (
    <nav className={`${isDarkMode ? 'bg-primary hover:shadow-lg/25   shadow-gray-400' : 'bg-blue-500 hover:shadow-lg/20 shadow-black' } w-full border-rounded-xl h-16 text-3xl flex items-center justify-center rounded-2xl relative`}>
      <h1>AI CODE REVIEWER</h1>
      <button
        onClick={toggleTheme}
        className="absolute right-8 top-1/2 transform -translate-y-1/2 p-2 rounded-lg cursor-pointer hover:text-black transition-colors"
        title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      >
        {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
      </button>
    </nav>
  )
}

export default Navbar