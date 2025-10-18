import React, { useState } from 'react'
import Navbar from './Navbar'
import Herosection from './Herosection'

const Home = ({isDarkMode , toggleTheme}) => {
  return (
    <div className="w-full h-full flex flex-col gap-4 overflow-hidden">
      <div className="px-4">
      < Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      </div>
  <div className="flex-1 overflow-hidden">
    <Herosection isDarkMode={isDarkMode} />
  </div>
</div>
  )
}

export default Home